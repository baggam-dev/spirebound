import {REMNANT_TITLE} from '../world/expedition.js';
import {remnantAltar,remnantFragments,remnantPartCount,remnantSeal,remnantSpawnPoints,REMNANT_NAMES,REMNANT_PARTS,REMNANT_SUMMON_TIME} from '../world/remnant-hunt.js';
import {drawEnemySector} from './enemy-attack-vfx.js';
import {drawSoftField} from './ground-visuals.js';
import {drawRemnantPartAttack,drawRemnantPartFields} from './remnant-part-effects.js';
import {drawRemnantCoreEffects} from './remnant-core-effects.js';
import {drawRemnantSplitReveal} from './remnant-split-reveal.js';
import {DeferredImage} from './asset-requests.js';
const altarArt=typeof Image==='undefined'?null:new DeferredImage();
if(altarArt)altarArt.src=new URL('../../assets/images/remnant-stone-seal-v1.png',import.meta.url).href;

export function remnantBattleTitle(r){return r.remnantBattle?.stage==='whole'?REMNANT_TITLE+' · 1/2 현현':r.remnantBattle?.stage==='split'?REMNANT_TITLE+' · 2/2 파편':'봉인조각 수호체 · '+(REMNANT_NAMES[r.remnantPart]||'');}
export function remnantObjective(s,r){
 if(s.floor!==7||s.key||s.practice&&!s.practice.phase)return '';
 const seal=remnantSeal(s);
 if(!seal||s.floors[7].some(room=>room.remnantSeal&&room.used))return '';
 const stage=r.remnantBattle?.stage;
 if(stage==='sealed')return '석제 인장을 풀어 수호체를 깨우세요';
 if(stage==='summoning')return '봉인 해제 · 수호체 출현';
 if(stage==='whole')return r.remnantBattle.version===2?'양손 협공 뒤 열린 인장을 노리세요':'봉인의 잔해 완전체 처치';
 if(stage==='split')return r.remnantBattle.splitReveal?'분리된 부위가 깨어납니다':'분리된 부위 '+r.enemies.filter(e=>e.remnantHuntVersion===1&&e.hp>0).length+'체 남음';
 if(seal.defeated.length===REMNANT_PARTS.length)return r.remnantSeal?'다섯 인장이 모였습니다 · 현현진으로':'봉인 해제 · 큰 봉인문으로';
 if(stage==='hunt')return '수호체 처치 · '+seal.defeated.length+'/5';
 return '봉인조각 수집 · '+seal.defeated.length+'/5';
}

function drawFragmentCandle(c,x,y,lit,time,reduced){
 if(lit){
  const sway=Math.sin(time*5.4)*.75+Math.sin(time*9.1)*.25;
  const lean=Math.round(sway*1.6),height=8+Math.round(Math.sin(time*7)*1.4);
  const glow=c.createRadialGradient(x+lean*.5,y-4,0,x+lean*.5,y-4,9+Math.sin(time*6));
  glow.addColorStop(0,'#ffaa5160');glow.addColorStop(.48,'#eb82342e');glow.addColorStop(1,'#eb823400');
  c.fillStyle=glow;c.fillRect(x-11,y-13,22,19);
  c.fillStyle='#b86b43';c.fillRect(x-2,y-5,5,4);
  c.fillStyle='#f4a34b';c.fillRect(x-1+lean,y-height,3,height-2);
  c.fillStyle='#ffd480';c.fillRect(x+lean,y-height+2,2,height-4);
  c.fillStyle='#fff2bc';c.fillRect(x,y-4,2,3);
  const ember=time%1.4;
  if(!reduced&&ember<.34){
   c.fillStyle=ember<.17?'#ffba6eac':'#f69e5861';
   c.fillRect(x+lean+Math.round(ember*4),y-height-1-Math.round(ember*8),1,1);
  }
 }else{
  c.fillStyle='#83718d';c.fillRect(x,y-3,1,2);
 }
 c.fillStyle=lit?'#c1a779':'#574b61';c.fillRect(x-2,y-1,5,6);
 c.fillStyle=lit?'#f0d1a1':'#7a6a80';c.fillRect(x-2,y-1,2,4);
 c.fillStyle=lit?'#836349':'#493e55';c.fillRect(x-4,y+5,9,2);
}

export function drawRemnantProgress(c,s,r,reduced=false){
 const objective=remnantObjective(s,r);
 if(!objective)return;
 const seal=remnantSeal(s);
 const battle=['whole','split'].includes(r.remnantBattle?.stage);
 c.save();
 c.textAlign='center';c.font='bold 11px Galmuri, monospace';
 c.fillStyle='#12141cdd';c.fillRect(391,55,178,battle?19:33);
 c.fillStyle='#f0d8e6';c.fillText(objective,480,68);
 if(!battle){
  for(let i=0;i<REMNANT_PARTS.length;i++){
   const time=reduced?.16:(s.elapsed??0)+i*.41;
   drawFragmentCandle(c,480+(i-2)*22,80,i<seal.defeated.length,time,reduced);
  }
 }
 c.restore();
}

function drawAltarBody(c,active){
 const width=56,height=48;
 if(altarArt?.naturalWidth===width*2&&altarArt.naturalHeight===height){
  c.imageSmoothingEnabled=false;
  c.drawImage(altarArt,active?width:0,0,width,height,-width/2,21-height,width,height);
  return;
 }
 c.fillStyle='#2a232e';c.fillRect(-25,7,50,10);c.fillRect(-20,17,40,4);
 c.fillStyle='#483b4f';c.fillRect(-22,4,44,8);
 c.fillStyle='#756073';c.fillRect(-19,-8,38,14);c.fillRect(-14,-13,28,6);
 c.fillStyle='#504051';c.fillRect(-17,-6,34,13);
 c.fillStyle='#9e8056';c.fillRect(-19,1,38,2);c.fillRect(-9,-10,18,2);
 for(const sign of [-1,1]){
  c.fillStyle='#292330';c.fillRect(sign*13-2,-6,5,13);
  c.fillStyle='#c3a275';c.fillRect(sign*13-2,-7,4,2);
 }
 c.fillStyle=active?'#f6bdfb':'#bd82cf';
 c.beginPath();c.moveTo(0,-10);c.lineTo(9,-3);c.lineTo(0,4);c.lineTo(-9,-3);c.closePath();c.fill();
 c.fillStyle=active?'#854797':'#3a273d';c.fillRect(-1,-7,2,8);c.fillRect(-4,-4,8,2);
 if(active){
  c.strokeStyle='#201823';c.lineWidth=2;c.beginPath();c.moveTo(-12,-12);c.lineTo(-4,-6);c.lineTo(-7,1);c.lineTo(-1,7);c.stroke();
  c.strokeStyle='#e5abf0';c.lineWidth=1;c.beginPath();c.moveTo(9,-10);c.lineTo(3,-4);c.lineTo(6,3);c.lineTo(12,8);c.stroke();
 }
}

function drawAltarBase(c,broken,glow){
 const {x,y}=remnantAltar;
 c.save();
 if(glow>0)drawSoftField(c,x,y,46,'#bc76df',glow);
 c.fillStyle='#15121e';c.beginPath();c.ellipse(x,y+13,35,12,0,0,Math.PI*2);c.fill();
 c.translate(x,y);
 drawAltarBody(c,broken);
 c.restore();
}

function drawRemnantAltar(c,s,r,reduced){
 const d=r.remnantBattle,active=d.stage==='summoning';
 const time=reduced?0:s.elapsed??0;
 drawAltarBase(c,active,active?.63:.38+Math.sin(time*3)*.07);
 if(!active)return;
 const progress=1-d.summonTime/REMNANT_SUMMON_TIME;
 for(const [i,[sx,sy]] of remnantSpawnPoints(r.remnantPart).entries()){
  const radius=24+(reduced?0:progress*17),color=i>=remnantPartCount(r.remnantPart)?'#c7a172':'#d5a1f4';
  drawSoftField(c,sx,sy,radius,color,.5+progress*.36);
  c.save();c.globalAlpha*=.36+progress*.42;c.strokeStyle=color;c.lineWidth=1.5;
  for(let n=0;n<4;n++){
   const a=n*Math.PI/2+(reduced?0:progress*.45);
   c.beginPath();c.ellipse(sx,sy,radius*.72,radius*.39,0,a,a+.63);c.stroke();
  }
  c.fillStyle='#f3d8ee';
  c.fillRect(sx-1,sy-8,2,6);c.fillRect(sx-1,sy+1,2,2);
  if(!reduced)for(let n=0;n<4;n++){
   const a=n*2.4+i,py=sy-Math.round((progress+n*.17)%1*24);
   c.fillRect(Math.round(sx+Math.cos(a)*radius*.35),py,2,2);
  }
  c.restore();
 }
}

export function drawRemnantHuntGround(c,s,r,reduced=false){
 const d=r.remnantBattle;if(!d)return;
 if(d.stage==='sealed'||d.stage==='summoning'){drawRemnantAltar(c,s,r,reduced);return;}
 if(d.version===2&&r.remnantPart&&!s.practice&&(d.stage==='hunt'||d.stage==='done')){
  drawAltarBase(c,true,0);
  const {x,y}=remnantAltar;
  if(!s.key&&d.stage==='done'&&r.xpDrops?.some(drop=>drop.fromX===x&&drop.fromY===y)){
   c.save();c.textAlign='center';c.font='12px Galmuri, monospace';
   c.fillStyle='#15121edd';c.fillRect(x-43,y-49,86,17);
   c.fillStyle='#eadea6';c.fillText('조각 경험치',x,y-36);
   c.restore();
  }
 }
 c.save();c.beginPath();c.rect(25,45,910,455);c.clip();c.setLineDash([]);
 drawRemnantPartFields(c,r,s.elapsed??0,reduced);
 drawRemnantCoreEffects(c,r,reduced);
 drawRemnantSplitReveal(c,r,reduced);
 for(const a of [...d.flashes,...d.attacks]){
  const flash=d.flashes.includes(a);c.globalAlpha=flash?.7:.75;c.strokeStyle=flash?'#f3d391':'#dbafe8';c.lineWidth=flash?3:.8;
  if(d.version===2&&a.owner!=='core'){drawRemnantPartAttack(c,a,r,{flash,reduced});continue;}
  if(a.kind==='cleave')drawEnemySector(c,a.x,a.y,160,a.aim,1.05,{warning:!flash,reduced,accent:'#dab0e7'});
  if(a.kind==='stomp'){drawSoftField(c,a.tx,a.ty,90,'#d9a4cd',flash?.7:.3);c.beginPath();c.arc(a.tx,a.ty,90,0,Math.PI*2);c.stroke();}
  if(a.kind==='rush'){const dx=a.tx-a.x,dy=a.ty-a.y,len=Math.hypot(dx,dy),angle=Math.atan2(dy,dx);c.save();c.translate(a.x,a.y);c.rotate(angle);c.strokeRect(0,-44,len,88);c.restore();}
  if(a.kind==='ray'){c.save();c.translate(a.x,a.y);c.rotate(a.aim);c.strokeRect(0,-22,1100,44);c.restore();}
  if(a.kind==='fan'){for(const offset of a.owner==='mouth'?[-.48,-.24,0,.24,.48]:[-.36,-.18,0,.18,.36]){c.beginPath();c.moveTo(a.x,a.y);c.lineTo(a.x+Math.cos(a.aim+offset)*130,a.y+Math.sin(a.aim+offset)*130);c.stroke();}}
  if(a.kind==='nova'){c.beginPath();c.arc(a.x,a.y,85,a.aim+Math.PI/8,a.aim+Math.PI*2-Math.PI/8);c.stroke();}
  c.fillStyle='#f1d9e6';c.font='11px Galmuri, monospace';c.textAlign='center';c.fillText(({cleave:'완전체 휘두르기',stomp:'내려찍기 · 원 밖으로',rush:'직선 돌진 · 옆으로',ray:'눈 광선',fan:'부위 탄막',nova:'방사 탄막 · 틈으로'})[a.kind],a.x,a.y-65);
 }
 c.restore();
}
export function drawRemnantSealDoor(c,s,target,x,y,vertical,{northDoorHeight=35,reduced=false}={}){
 if(!target?.remnantSeal||target.used||s.key)return;
 const count=remnantFragments(s),open=count===REMNANT_PARTS.length;
 const w=vertical?29:80,h=vertical?70:northDoorHeight;
 c.save();c.translate(x,y);
 c.fillStyle='#211923';c.fillRect(0,0,w,h);
 c.fillStyle=open?'#141016':'#48364c';c.fillRect(4,4,w-8,h-8);
 c.strokeStyle=open?'#d9aa72':'#8f6c9d';c.lineWidth=2;c.strokeRect(2,2,w-4,h-4);
 if(!open){
  c.fillStyle='#251b2b';c.fillRect((w>>1)-1,5,2,h-10);
  c.strokeStyle='#aa77bb';c.lineWidth=1;
  c.beginPath();c.moveTo(5,5);c.lineTo(w-5,h-5);c.moveTo(w-5,5);c.lineTo(5,h-5);c.stroke();
 }
 for(let i=0;i<REMNANT_PARTS.length;i++){
  const time=reduced?.16:(s.elapsed??0)+i*.41;
  drawFragmentCandle(c,vertical?w/2:12+i*14,vertical?10+i*12:Math.round(h*.68),i<count,time,reduced);
 }
 c.restore();
}

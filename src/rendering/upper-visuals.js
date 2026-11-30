import {drawMordoAttackOrnaments} from './mordo-collapse.js';
import {upperAttackProgress} from '../combat/boss-pressure.js';
import {drawResurrectedKing} from './resurrected-king.js';
import {kingResurrectionAge,kingFirstAttack} from './king-resurrection.js';
import {drawEnemyField,drawEnemySector} from './enemy-attack-vfx.js';
import {drawJudgmentStripe} from './boss-attack-vfx.js';
import {drawMordoPresentation} from './mordo-presentation-art.js';
import {drawReferenceMordoAttack} from './reference-frame-art.js';
import {drawFeedbackSprite} from './feedback-sprites.js';
import {drawVeraSigil} from './vera-effects.js';
import {strokeThreat,strokeWarning} from './threat-contours.js';
import {drawKingAura} from './king-aura.js';
import {drawMordoPhase3Sprite} from './mordo-phase3-sprite.js';
import {drawMordoPhase2Sprite} from './mordo-phase2-sprite.js';
import {drawMordoPhase1Sprite} from './mordo-phase1-sprite.js';
import {drawShadowAura} from './shadow-aura.js';
import {drawRiftHunterSprite} from './rift-hunter-sprite.js';
import {drawPulseTurretSprite} from './pulse-turret-sprite.js';
import {drawRoyalGuardSprite} from './royal-guard-sprite.js';
import {drawStarBearerSprite} from './star-bearer-sprite.js';
import {drawSoftField} from './ground-visuals.js';
import {drawAstralSniperSprite} from './astral-sniper-sprite.js';
import {drawStarKnightSprite} from './star-knight-sprite.js';
import {drawGravityMageSprite} from './gravity-mage-sprite.js';
import {bossPose,drawWeaponStreak} from './boss-poses.js';
import {drawArmorDetail} from './pixel-world.js';
import {upperTypes,kingPhase,fanOffsets,judgmentStripe,slashReach,ringOffsets,gateSlashCount} from '../combat/upper-floors.js';
const TAU=Math.PI*2;
function circle(c,x,y,r){drawSoftField(c,x,y,r,typeof c.strokeStyle==='string'?c.strokeStyle.slice(0,7):'#dba5ff',.6);}
function label(c,text,x,y,color='#eacaff'){c.fillStyle=color;c.font='bold 12px Galmuri, monospace';c.textAlign='center';c.fillText(text,x,y);}
function capsule(c,a,outlineOnly=false){const dx=a.tx-a.x,dy=a.ty-a.y,theta=Math.atan2(dy,dx);c.save();c.translate(a.x,a.y);c.rotate(theta);const length=Math.hypot(dx,dy);c.beginPath();c.moveTo(0,-35);c.lineTo(length,-35);c.arc(length,0,35,-Math.PI/2,Math.PI/2);c.lineTo(0,35);c.arc(0,0,35,Math.PI/2,Math.PI*1.5);c.closePath();if(!outlineOnly)c.fill();strokeThreat(c);c.restore();}
function attackShape(c,e,a,flash=false,reduced=false){c.save();const strong=a.kind==='judgment'||a.finisher;c.strokeStyle=strong?'#ffc091':'#dba5ff';c.fillStyle=flash?'#f1d8ff66':strong?'#e36c7838':'#ad5bdd30';c.lineWidth=flash?4:.8;if(!flash)c.globalAlpha=a.time<.25?.75:.5;c.setLineDash(flash||a.moving?[]:[6,4]);
 if(a.kind==='dash'){capsule(c,a);if(!flash&&!a.moving)label(c,e.gateTitle?'방패 돌진 → '+gateSlashCount(e)+'연 베기 · 장애물로 유도':'돌진',a.tx,a.ty-42);}
 else if(a.kind==='slash'){drawEnemySector(c,a.x,a.y,slashReach(e),a.aim,1.15,{warning:!flash,fade:flash?Math.min(1,(a.time??.25)/.25):1,reduced,accent:strong?'#f3ae8a':'#c3a0e4'});if(!flash&&e.gateTitle&&e.type==='starKnight')label(c,'방패 연계 · 베기 '+(a.step+1)+'/'+gateSlashCount(e),a.x,a.y-58);if(!flash&&e.variant==='king'&&kingPhase(e)>=2)label(c,'연속 베기 '+(a.step+1)+'/'+(kingPhase(e)===3?3:2),a.x,a.y-58);}
 else if(a.kind==='mark'||a.kind==='blink'){if(a.chain==='tripleMark'&&!flash)label(c,'추적 인장 '+(a.step+1)+'/3',a.tx,a.ty-78);circle(c,a.tx,a.ty,a.kind==='blink'?35:65);if(strong){c.setLineDash([]);label(c,'!! 2♥',a.tx,a.ty-78,'#ffc091');}else if(a.kind==='blink')label(c,'출현',a.tx,a.ty-45);}
 else if(a.kind==='judgment'){const z=judgmentStripe(a);drawJudgmentStripe(c,z,{flash,remaining:a.time,progress:upperAttackProgress(e,a),reduced});if(!flash){label(c,'!! 2♥ · '+(a.step+1)+'/4',z.x+z.w/2,z.y+z.h/2,'#ffc091');if(a.step<3){const next=judgmentStripe(a,a.step+1);c.globalAlpha=.28;drawJudgmentStripe(c,next,{reduced,secondary:true});label(c,'다음',next.x+next.w/2,next.y+next.h/2,'#aaa6b0');}}}
 else if(a.kind==='fan'){if(e.gateTitle&&!flash)label(c,(e.gateFury&&a.step===2?'세 갈래 마무리':'별빛 연사 '+(a.step+1)+'/3'),a.x,a.y-65);for(const offset of fanOffsets(e,a)){c.beginPath();c.moveTo(a.x,a.y);c.lineTo(a.x+Math.cos(a.aim+offset)*850,a.y+Math.sin(a.aim+offset)*850);if(flash)c.stroke();else strokeWarning(c);}}
 else if(a.kind==='ring'){c.beginPath();c.arc(a.x,a.y,90,a.aim+Math.PI/10,a.aim+TAU-Math.PI/10);if(flash)c.stroke();else strokeWarning(c);for(const offset of ringOffsets){const theta=a.aim+offset;c.beginPath();c.moveTo(a.x+Math.cos(theta)*78,a.y+Math.sin(theta)*78);c.lineTo(a.x+Math.cos(theta)*108,a.y+Math.sin(theta)*108);if(flash)c.stroke();else strokeWarning(c);}c.strokeStyle='#9edac9';c.setLineDash([]);c.beginPath();c.arc(a.x,a.y,93,a.aim-Math.PI/20,a.aim+Math.PI/20);c.stroke();label(c,'틈',a.x+Math.cos(a.aim)*125,a.y+Math.sin(a.aim)*125,'#9edac9');}
 c.restore();}
export function drawUpperGround(c,e,time=0,reduced=false){c.save();c.beginPath();c.rect(25,45,910,455);c.clip();drawVeraSigil(c,e,time,{reduced});if(e.darkFlash){drawMordoAttackOrnaments(c,e,e.darkFlash,{flash:true,reduced});attackShape(c,e,e.darkFlash,true,reduced);}if(e.darkAttack){drawMordoAttackOrnaments(c,e,e.darkAttack,{reduced});attackShape(c,e,e.darkAttack,false,reduced);}if(kingFirstAttack(e))label(c,'각성 · 첫 공격',e.x,Math.min(488,e.y+52),'#eadbb0');c.save();
 if(e.gravity){const g=e.gravity,active=g.time<1.7;drawEnemyField(c,g.x,g.y,115,{kind:active?'gravity':'warning',accent:'#b69ad4',time,reduced,progress:1-Math.min(1,Math.max(0,g.time-1.7))});label(c,active?'인력 활성':'인력 예고',g.x,g.y-125);}
 if(e.guardPortal){const g=e.guardPortal;c.strokeStyle='#ccb2fa';c.fillStyle='#7c4c9b55';c.setLineDash([4,4]);circle(c,g.x,g.y,30);c.beginPath();c.moveTo(g.x-20,g.y);c.lineTo(g.x+20,g.y);c.moveTo(g.x,g.y-20);c.lineTo(g.x,g.y+20);c.stroke();label(c,'망령 소환',g.x,g.y-40);}
 c.restore();c.restore();}
export function drawUpperLinks(c,room,time=0){c.save();c.beginPath();c.rect(25,45,910,455);c.clip();c.lineWidth=1;for(const e of room.enemies)if(e.type==='starBearer'&&e.gateTitle&&e.hp>0&&!(e.frozen>0)){c.strokeStyle='#edcf7980';c.fillStyle='#ddbb6320';c.setLineDash([3,7]);drawSoftField(c,e.x,e.y,170,'#edcf79',.25);for(const n of room.enemies)if(n!==e&&n.hp>0&&Math.hypot(n.x-e.x,n.y-e.y)<170){c.beginPath();c.moveTo(e.x,e.y);c.lineTo(n.x,n.y);c.stroke();label(c,'↑',n.x,n.y-42,'#f1d883');}label(c,'공격 가속',e.x,e.y-58,'#f1d883');}c.restore();}
export function drawUpperThreatContours(c,e,reduced=false){
 const a=e.darkAttack;if(e.hp<=0||!a||!['slash','dash'].includes(a.kind))return;
 c.save();c.beginPath();c.rect(25,45,910,455);c.clip();c.globalAlpha*=.8;
 if(a.kind==='slash')drawEnemySector(c,a.x,a.y,slashReach(e),a.aim,1.15,{warning:true,outlineOnly:true,reduced});
 else{c.strokeStyle='#dba5ff';c.lineWidth=1.4;c.setLineDash(a.moving?[]:[6,4]);capsule(c,a,true);}
 c.restore();
}
function polygon(c,points,color){c.fillStyle=color;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();}
function sword(c,x,y,rotation=0){c.save();c.translate(x,y);c.rotate(rotation);polygon(c,[[-5,12],[-5,-27],[0,-40],[5,-27],[5,12]],'#d4c6e4');polygon(c,[[-2,7],[-2,-28],[0,-36],[1,-27],[1,7]],'#f4eaff');c.fillStyle='#c5a56c';c.fillRect(-11,9,22,4);c.fillStyle='#58405c';c.fillRect(-2,13,4,11);c.fillStyle='#e5c985';c.fillRect(-3,21,6,3);c.restore();}
function armor(c,body,trim,glow,legs=true){c.fillStyle=body;c.fillRect(-14,-16,28,31);c.fillStyle=trim;c.fillRect(-20,-17,9,15);c.fillRect(11,-17,9,15);c.fillRect(-10,-31,20,18);c.fillStyle=glow;c.fillRect(-7,-23,14,3);c.fillRect(-2,-9,4,19);if(legs){c.fillStyle=body;c.fillRect(-12,13,9,12);c.fillRect(3,13,9,12);}}
function kingDetail(c,phase,time){
 const broken=phase>=2,possessed=phase>=3;
 polygon(c,[[-18,-9],[-25,14],[-19,25],[-12,20],[-9,-9]],possessed?'#b970d8':'#8a425f');
 polygon(c,[[18,-9],[25,14],[19,25],[12,20],[9,-9]],possessed?'#b970d8':'#8a425f');
 c.fillStyle='#e5ba70';c.fillRect(-14,-38,28,3);for(const x of [-13,-3,9]){c.fillRect(x,-47,4,10);c.fillStyle=broken?'#db8dbd':'#f4d993';c.fillRect(x+1,-48,2,3);c.fillStyle='#e5ba70';}
 if(broken){c.fillStyle='#48293f';c.fillRect(3,-46,2,10);c.fillRect(5,-40,4,2);}if(possessed){c.fillStyle='#f4b6ff';c.fillRect(-7,-24,4,2);c.fillRect(4,-24,4,2);}
 c.fillStyle=possessed?'#e6addd':'#ac8cae';c.fillRect(-13,-11,4,19);c.fillRect(9,-11,4,19);c.fillStyle='#e2be86';c.fillRect(-4,3,8,3);
 if(possessed){const sway=Math.round(Math.sin(time*4)*2);c.fillStyle='#d48cf355';c.fillRect(-19+sway,20,8,3);c.fillRect(11-sway,20,8,3);}
}
export function drawUpper(c,e,time=0,reduced=false,staticPose=false){if(e.shadowBoss===1&&e.variant==='king')e={...e,hp:e.max*.25};if(e.variant!=='king'&&!upperTypes.includes(e.type))return;const attackPose=bossPose(e);const arrival=kingResurrectionAge(e);if((arrival===null||arrival>=.55)&&drawResurrectedKing(c,e,attackPose,time,{reduced,staticPose})){drawKingTransition(c,e);return;}if(e.variant==='king'&&kingPhase(e)>=2){const final=kingPhase(e)===3;drawShadowAura(c,e,time,{reduced,staticPose,width:final?130:100,height:final?112:92,opacity:staticPose ? .16 : final ? .22 : .18,speed:final?1.15:1,intensity:attackPose.stage==='windup'?1.1:1});}drawKingAura(c,e,time,{reduced,staticPose});if(drawMordoPresentation(c,e,time,{reduced,staticPose})){drawKingTransition(c,e);return;}if(drawReferenceMordoAttack(c,e,attackPose,{reduced,staticPose})){drawKingTransition(c,e);return;}if(drawFeedbackSprite(c,e,time,{reduced,staticPose,attack:attackPose})){drawKingTransition(c,e);return;}if(drawMordoPhase1Sprite(c,e,attackPose,time,{reduced,staticPose})||drawMordoPhase2Sprite(c,e,attackPose,time,{reduced,staticPose})||drawMordoPhase3Sprite(c,e,attackPose,time,{reduced,staticPose})){drawKingTransition(c,e);return;}if(e.type==='riftHunter')drawShadowAura(c,e,time,{reduced,staticPose,intensity:attackPose.stage==='windup'?1.2:1});if(drawRiftHunterSprite(c,e,attackPose,time,{reduced,staticPose})||drawPulseTurretSprite(c,e,attackPose)||drawRoyalGuardSprite(c,e,attackPose,time,{reduced,staticPose})||drawStarBearerSprite(c,e,attackPose,time,{reduced,staticPose})||drawStarKnightSprite(c,e,attackPose,time,{reduced,staticPose})||drawAstralSniperSprite(c,e,attackPose,time,{reduced,staticPose})||drawGravityMageSprite(c,e,attackPose,time))return;c.save();c.translate(e.x,e.y);const red=!!e.escapeDepth,body=red?'#8e344b':'#343049',trim=red?'#d87683':'#8a799e',glow=red?'#ffc2ac':'#d5b8ff';c.fillStyle='#0005';c.fillRect(-21,19,42,7);c.translate(0,attackPose.bodyY);
 if(e.variant==='king'){const phase=kingPhase(e);if(phase>=2){c.strokeStyle='#ff79d9';c.fillStyle='#d34bc52a';c.lineWidth=3;circle(c,0,-4,47+Math.sin(time*5)*3);for(const side of [-1,1])polygon(c,[[side*15,-45],[side*44,-79],[side*32,-28]],'#f29fe3');}if(phase>=3){polygon(c,[[-18,-25],[-92,-91],[-72,15],[0,42],[72,15],[92,-91],[18,-25]],'#974dbd66');for(const side of [-1,1])polygon(c,[[side*25,-20],[side*86,-64],[side*51,8]],'#bf7cde55');}c.scale(1.6,1.6);if(e.kneel>0)c.translate(0,9);const flutter=Math.round(Math.sin(time*3)*3);polygon(c,[[-18,-12],[-27-flutter,26],[-8,21],[0,27],[11,20],[27-flutter,26],[18,-12]],'#6e2848');polygon(c,[[-16,-10],[-20-flutter,22],[-13,19],[-9,-7]],'#a34d68');armor(c,phase>=2?'#491b42':'#252031',phase>=2?'#d565ad':'#74617f',phase>=2?'#fff0f9':'#d8acff');c.fillStyle='#d2ac62';c.fillRect(-13,-37,26,5);for(const x of [-13,-3,9])c.fillRect(x,-44,4,9);if(phase>=2){c.fillStyle='#e6b1ff';c.fillRect(5,-37,3,10);c.fillRect(-9,-8,3,15);c.fillRect(5,3,7,3);}if(e.darkAttack?.kind==='mark'&&e.darkAttack.finisher)sword(c,0,-40,Math.PI);else if(e.kneel>0)sword(c,23,4,Math.PI);else {drawWeaponStreak(c,24,-3,attackPose.weapon,attackPose.release);sword(c,24,-3,attackPose.weapon);}
 }else if(e.type==='starKnight'){armor(c,body,trim,glow);drawWeaponStreak(c,24,-1,attackPose.weapon,attackPose.release);sword(c,24,-1,attackPose.weapon);c.save();c.translate(0,-attackPose.charge*4);c.rotate((e.darkAttack?.aim??e.facing??0)-Math.PI);polygon(c,[[-34,-18],[-17,-18],[-15,9],[-25,22],[-36,9]],e.darkAttack?'#c5b5eb':'#766991');c.strokeStyle='#eee0ff';c.strokeRect(-31,-11,10,20);c.restore();}
 else if(e.type==='royalGuard'){polygon(c,[[-16,-20],[-22,29],[-12,19],[-5,31],[4,20],[16,30],[18,-17]],red?'#a3466180':'#8f75b080');armor(c,body,trim,glow,false);polygon(c,[[-12,10],[-15,24],[-4,18],[3,27],[13,14]],red?'#c2668060':'#aa93cf60');sword(c,23,-1);}
 else if(e.type==='astralSniper'){polygon(c,[[-11,-25],[-19,-5],[-11,16],[12,16],[17,-4],[7,-25]],body);c.fillStyle=glow;c.fillRect(-5,-14,10,3);c.fillStyle=trim;c.fillRect(-11,15,7,12);c.fillRect(5,15,7,12);c.save();c.rotate(attackPose.stage==='windup'?-.25-attackPose.charge*.3:attackPose.stage==='strike'?.12:0);c.strokeStyle='#dbbf86';c.lineWidth=4;c.beginPath();c.moveTo(24,-35);c.lineTo(35,-5);c.lineTo(24,23);c.stroke();c.lineWidth=1;c.beginPath();c.moveTo(24,-35);c.lineTo(24-attackPose.charge*8,-5);c.lineTo(24,23);c.stroke();c.fillStyle='#dbcce8';c.fillRect(8,-7,33,3);c.restore();}
 else if(e.type==='gravityMage'){c.translate(0,Math.sin(time*3)*4-8);polygon(c,[[0,-33],[-17,10],[-7,7],[0,17],[9,7],[17,10]],body);c.fillStyle=glow;c.fillRect(-5,-13,10,4);c.strokeStyle=trim;c.lineWidth=2;for(let i=0;i<3;i++){const a=time*2+i*TAU/3;c.fillStyle=glow;circle(c,Math.cos(a)*26,Math.sin(a)*13-9,4);}c.strokeStyle='#a978cd';c.beginPath();c.ellipse(0,-9,28,14,0,0,TAU);c.stroke();}
 else if(e.type==='starBearer'){c.fillStyle=body;c.fillRect(-15,-7,30,25);c.fillStyle=trim;c.fillRect(-16,17,9,10);c.fillRect(7,17,9,10);const pts=[];for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?12:28;pts.push([Math.cos(a)*r,Math.sin(a)*r-19]);}polygon(c,pts,red?'#e19680':'#d5b574');c.fillStyle=glow;c.fillRect(-5,-24,10,10);}
 else if(e.type==='pulseTurret'){c.fillStyle=trim;c.fillRect(-25,11,50,12);c.fillStyle=body;c.fillRect(-20,5,40,9);polygon(c,[[0,-38],[-16,-15],[0,7],[16,-15]],glow);c.strokeStyle=trim;c.lineWidth=3;c.beginPath();c.ellipse(0,-13,26,9,0,0,TAU);c.stroke();}
 else if(e.type==='riftHunter'){polygon(c,[[-18,-12],[-9,-27],[7,-23],[18,-9],[10,6],[-13,6]],body);c.fillStyle=glow;c.fillRect(-4,-15,12,3);c.fillStyle=trim;c.fillRect(-19,4,11,15);c.fillRect(6,4,17,7);sword(c,-22,3,-.8);sword(c,24,3,.8);c.strokeStyle=glow;c.setLineDash([3,5]);c.beginPath();c.moveTo(-27,-28);c.lineTo(-33,17);c.stroke();}
 if(['astralSniper','riftHunter'].includes(e.type)){c.fillStyle='#d0bcd177';c.fillRect(-9,-22,15,2);c.fillRect(-9,0,3,11);c.fillStyle='#c4a375';c.fillRect(-8,11,17,3);c.fillStyle='#f0dbaa';c.fillRect(-1,11,3,3);}if(e.type==='gravityMage'){c.strokeStyle='#cfb486';c.lineWidth=2;c.beginPath();c.moveTo(-10,-6);c.lineTo(0,9);c.lineTo(10,-6);c.stroke();c.fillStyle='#f4e0c4';c.fillRect(-1,-24,2,5);}if(e.type==='pulseTurret'){polygon(c,[[0,-35],[-12,-15],[0,2]],'#f0dfff');c.fillStyle='#c8b196';c.fillRect(-22,13,44,2);c.fillStyle='#544658';c.fillRect(-17,18,7,4);c.fillRect(10,18,7,4);}if(e.type==='starBearer'){c.fillStyle='#f5df9b';c.fillRect(-2,-37,4,10);c.fillStyle='#685075';c.fillRect(-3,-22,6,6);}
 if(e.variant==='king'||['starKnight','royalGuard'].includes(e.type))drawArmorDetail(c,time,e.variant==='king');if(e.variant==='king')kingDetail(c,kingPhase(e),time);c.restore();drawKingTransition(c,e);}



function drawKingTransition(c,e){if(e.kingTransition>0){c.save();label(c,kingPhase(e)===2?'왕관이 갈라진다':e.resurrectionVersion===1?'죽음을 넘어, 왕이 돌아온다':'왕관 속 마왕이 깨어난다',480,90);c.restore();}}

import {drawEarlySlate} from './early-slate.js';
import {paintSanctumInlay,drawReturnAtmosphere} from './sanctum-finish.js';
import {isUpperHallFloor,drawUpperHallFloor} from './upper-hall-art.js';
import {isInfestedFloor,drawInfestedHallFloor} from './infested-hall-art.js';
import {drawPrismHallFloor} from './prism-hall-art.js';
import {drawArchiveFloor} from './archive-art.js';
import {drawGuardHallFloor} from './guard-hall-art.js';
import {drawHallFloor} from './environment-art.js';
import {iconSVG} from './pixel-icons.js';
import {formationName} from '../world/formations.js';
import {drawRoomBackdrop} from './room-backdrops.js';
import {drawSoftField} from './ground-visuals.js';
export const floorNames=['잊힌 돌의 전당','파수꾼의 회랑','고대신의 서고','프리즘의 왕좌','독화의 온실','군체의 심장','무너진 천문관','몰락한 왕좌','군단장의 전장','대악마의 옥좌'];
export function floorName(s,index=s.floor){return s.bossLayoutVersion===1?(index===7?'봉인의 중추':index===9?'영원의 왕좌':floorNames[index]||'탑의 길'):floorNames[index]||'탑의 길';}
const tones=['#34473b35','#45403745','#39335350','#303c5750','#28453055','#373c2750','#1b204966','#36162c66','#552b303d','#3b213f50'];
const label=(c,t,x,y,color='#cab9d6',size=12)=>{c.fillStyle=color;c.textAlign='center';c.font=`${size}px Galmuri, monospace`;c.fillText(t,x,y);};
export function drawFloorMood(c,s,r){if(s.floor===0&&drawHallFloor(c,s,r)||s.floor===1&&drawGuardHallFloor(c,s,r)||s.floor===2&&drawArchiveFloor(c,s,r)||s.floor===3&&drawPrismHallFloor(c,s,r)||isInfestedFloor(s.floor)&&drawInfestedHallFloor(c,s,r)||isUpperHallFloor(s.floor)&&drawUpperHallFloor(c,s,r)){drawEarlySlate(c,s);drawReturnAtmosphere(c,s,r);return;}c.save();c.beginPath();c.rect(26,45,908,455);c.clip();c.fillStyle=s.floor===0?'#303b48':tones[s.floor]||tones[0];c.fillRect(26,45,908,455);const group=Math.floor(s.floor/2);c.lineWidth=1;
 if(group===0){for(const x of [110,810]){c.fillStyle='#73766455';for(let i=0;i<4;i++)c.fillRect(x+(i%2)*7,55+i*10,48-i*7,7);c.strokeStyle='#9e96775a';c.beginPath();c.moveTo(x+25,61);c.lineTo(x+25,105);c.moveTo(x+12,74);c.lineTo(x+38,74);c.stroke();}c.strokeStyle='#c7b27b22';c.strokeRect(370,210,220,120);}
 if(group===1){for(const x of [120,760]){c.fillStyle='#554757';c.fillRect(x,48,70,36);for(let i=0;i<7;i++){c.fillStyle=['#6c6485','#968768','#687f84'][i%3];c.fillRect(x+4+i*9,54,6,24);}c.fillStyle='#bba5d64a';c.beginPath();c.moveTo(x+35,430);c.lineTo(x+51,455);c.lineTo(x+35,480);c.lineTo(x+19,455);c.closePath();c.fill();}c.strokeStyle='#b3a3d422';c.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3;c.moveTo(480+Math.cos(a)*70,270+Math.sin(a)*70);c.lineTo(480+Math.cos(a+Math.PI*2/3)*70,270+Math.sin(a+Math.PI*2/3)*70);}c.stroke();}
 if(group===2){c.strokeStyle='#8d9b4655';c.lineWidth=3;for(const side of [45,915]){c.beginPath();c.moveTo(side,80);c.bezierCurveTo(side-15,180,side+20,310,side,465);c.stroke();for(let i=0;i<6;i++){c.fillStyle='#79834d66';c.beginPath();c.ellipse(side+(side<480?9:-9),115+i*60,12,5,i*.7,0,Math.PI*2);c.fill();}}c.fillStyle='#8b87602b';for(const [x,y] of [[155,68],[765,465],[95,405]]){c.fillRect(x,y,25,5);c.fillRect(x+9,y-8,4,20);}}
 if(s.floor===6){c.strokeStyle='#c1a96730';c.beginPath();c.ellipse(480,270,160,100,0,0,Math.PI*2);c.ellipse(480,270,110,70,.6,0,Math.PI*2);c.moveTo(320,270);c.lineTo(640,270);c.moveTo(480,170);c.lineTo(480,370);c.stroke();for(let i=0;i<22;i++){const x=80+(i*157)%795,y=70+(i*113)%395;c.fillStyle='#d6c8a642';c.fillRect(x,y,2,2);}for(const x of [140,790]){c.fillStyle='#7a718b66';c.fillRect(x,54,38,8);c.fillRect(x+8,62,12,34);c.fillStyle='#bba67988';c.fillRect(x-5,53,50,4);}}
 if(s.floor===7){c.fillStyle='#7d304a48';c.fillRect(425,45,110,455);c.fillStyle='#c0a25c44';c.fillRect(425,45,3,455);c.fillRect(532,45,3,455);for(const x of [145,760]){c.fillStyle='#725f7055';c.fillRect(x,48,38,35);c.fillRect(x+8,83,21,15);c.fillStyle='#80334b';c.beginPath();c.moveTo(x+60,45);c.lineTo(x+87,45);c.lineTo(x+85,106);c.lineTo(x+76,91);c.lineTo(x+68,110);c.closePath();c.fill();c.fillStyle='#ba9c6555';c.fillRect(x+66,58,15,4);}}
 if(s.floor>=8){const infernal=s.floor===8?'#c75d48':'#b66d86';c.fillStyle=s.floor===8?'#7c3c3050':'#4b2a4a58';for(const x of [48,902]){c.fillRect(x,76,11,345);c.fillStyle=infernal+'55';for(let y=92;y<408;y+=56)c.fillRect(x+2,y,7,3);c.fillStyle=s.floor===8?'#7c3c3050':'#4b2a4a58';}c.fillStyle=infernal+'18';for(let i=0;i<16;i++){const x=90+(i*137)%780,y=145+(i*89)%290;c.fillRect(x,y,4+i%3*2,2);}c.fillStyle='#14151c55';for(const x of [165,770]){c.fillRect(x,65,28,54);c.fillRect(x+6,119,16,17);}}

 if(r.gate){c.strokeStyle=r.used?'#cab78455':'#c794e555';c.lineWidth=3;c.beginPath();c.moveTo(315,130);c.lineTo(645,130);c.stroke();if(!r.used){for(let i=0;i<8;i++){c.fillStyle='#a87fca88';c.fillRect(348+i*36,119,5,22);}}}
 c.restore();drawRoomBackdrop(c,s,r);if(s.floor===0){c.save();c.beginPath();c.rect(26,45,908,455);c.clip();paintSanctumInlay(c,s,r);c.restore();}drawReturnAtmosphere(c,s,r);}
export function drawRoomStory(c,s,r){c.save();if(r.gate&&!s.key){const guards=r.enemies.filter(e=>e.hp>0);if(!r.used){guards.forEach((e,i)=>{const x=190+i*330;c.fillStyle='#201824';c.fillRect(x,63,250,6);c.fillStyle=e.gateFury?'#f19a76':'#c19bdc';c.fillRect(x,63,250*Math.max(0,e.hp/e.max),6);label(c,(e.gateTitle||(e.type==='starKnight'?'왕의 방패, 칼드':'별의 눈, 베라'))+(e.gateFury?' · 격노':''),x+125,57,e.gateFury?'#f4b191':'#d9c2ec',11);if(e.gateFury){drawSoftField(c,e.x,e.y-4,40,'#f19a76',.32);c.fillStyle='#f8bd8b99';for(const [dx,dy] of [[-17,-19],[16,-8],[-12,14],[11,20]])c.fillRect(e.x+dx,e.y+dy,3,4);}});}if(r.gateBanner>0)label(c,r.used?'왕좌의 봉인이 풀렸다 · 유물함 개방':'왕좌의 문지기',480,158,'#ead7a3',17);}
 if(s.floor>=6&&!s.key&&!r.gate&&r.type!=='boss'&&r.enemies.length)label(c,r.intro?'상층의 첫 전투':formationName(r),480,77,'#bcaed0',11);
 if(r.rest&&!s.key)label(c,'왕좌 앞의 쉼터',480,440,'#b7d5cf',13);
 c.restore();}
export function returnStoryMarkup(royal=true){return `<div class="story-scene ${royal?'royal-fall':'old-key'}" aria-hidden="true"><div class="story-throne"></div><div class="story-king"><i></i><b></b></div><div class="story-crown">♛</div><div class="story-key">${iconSVG('exitKey')}</div><div class="story-pulse"></div></div>`;}
export function escapeStoryMarkup(){return '<div class="exit-scene" aria-hidden="true"><div class="exit-light"></div><div class="exit-door left"></div><div class="exit-door right"></div><div class="exit-hero"></div></div>';}

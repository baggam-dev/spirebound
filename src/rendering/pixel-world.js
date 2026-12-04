import {drawSkeletonSprite,drawSkeletonProjectile} from './skeleton-art.js';
import {drawFairyProjectile} from './fairy-feedback.js';
import {drawSupportSprite} from './support-sprites.js';
import {drawPursuerSprite} from './pursuer-sprite.js';
import {isUpperHallFloor,upperHallLoaded,drawUpperHallDoor,isUpperHallObstacle} from './upper-hall-art.js';
import {isInfestedFloor,infestedHallLoaded,drawInfestedHallDoor,isInfestedHallObstacle} from './infested-hall-art.js';
import {prismHallLoaded,drawPrismHallDoor,isPrismHallObstacle} from './prism-hall-art.js';
import {archiveLoaded,drawArchiveDoor,isArchiveObstacle} from './archive-art.js';
import {guardHallLoaded,drawGuardHallDoor} from './guard-hall-art.js';
import {environmentArtLoaded,drawHallDoor,drawEnvironmentProp} from './environment-art.js';
import {drawEnvironmentFacilities} from './environment-ambience.js';
import {drawTrialKeeper} from './trial-keeper.js';
import {DeferredImage} from './asset-requests.js';
import {drawAmbusherSprite} from './ambusher-sprite.js';
import {drawRingcasterSprite} from './ringcaster-sprite.js';
import {drawStraferSprite} from './strafer-sprite.js';
import {drawWardenSprite} from './warden-sprite.js';
import {drawFlowerSprite} from './flower-sprite.js';
import {drawPrismSprite} from './prism-sprite.js';
import {drawSlimeSprite} from './slime-sprite.js';
import {drawHero} from './hero.js';
import {heroPresentationPose} from './ordinary-presentation-state.js';
import {drawReferenceHero,drawReferenceHeroLanding} from './reference-frame-art.js';
import {heroLandingFrame} from './hero-landing.js';
import {heroCastPose} from './hero-cast-state.js';
import {drawHeroCast} from './hero-cast-art.js';
import {drawGruntSprite} from './grunt-sprite.js';
import {objectPoint,royalReliquaryPoint,royalReliquaryRoom} from '../world/object-positions.js';
import {interactionAge} from './interaction-visuals.js';
import {bossPose} from './boss-poses.js';
import {drawSynergyTrail,drawHostileProjectile} from './combat-vfx.js';
import {drawVeraArrow} from './vera-effects.js';
import {drawElementNock,drawSkillTrail} from './skill-visuals.js';
import {segmentBlocked} from '../world/terrain.js';
// Presentation only: animation history never enters the saved run or combat RNG.
const motion = new WeakMap();
let heroShots=new WeakMap(),heroShotFaces=new WeakMap();
export function notifyHeroShot(player,time){if(player&&Number.isFinite(time)){heroShots.set(player,time);heroShotFaces.delete(player);}}
export function clearHeroShots(player){if(player){heroShots.delete(player);heroShotFaces.delete(player);motion.delete(player);}else{heroShots=new WeakMap();heroShotFaces=new WeakMap();}}
export function heroShotRecoil(player,time){const age=time-(heroShots.get(player)??-Infinity);return age>=0?Math.max(0,1-age/.2):0;}
export function heroShotFacing(player,time,projectile){
 if(!(heroShotRecoil(player,time)>0))return 0;
 if(!heroShotFaces.has(player)&&Number.isFinite(projectile?.vx)&&Math.abs(projectile.vx)>20)heroShotFaces.set(player,Math.sign(projectile.vx));
 return heroShotFaces.get(player)||0;
}
export function heroShotProjectile(run){return run?.projectiles?.findLast(b=>!b.enemy&&!b.passive&&!b.turretShot&&!b.seeker&&!(b.delay>0)&&b.life>2.7);}
const ink = '#111720';
const palettes = {fire:['#ff713d','#ffe7a0'],frost:['#71c9ef','#e8fcff'],poison:['#73cc68','#d7ff99'],chain:['#a18aff','#f5e9ff'],precision:['#dbc18a','#fff0c6']};
export function heroPreparingShot(run){
 const p=run?.player;if(!p||!(run.attack>0&&run.attack<.18))return false;
 const room=run.floors?.[run.floor]?.[run.room];
 return !!room?.enemies?.some(enemy=>enemy.hp>0&&!['air','splitJump'].includes(enemy.phase)&&enemy.attackPhase!=='leap'&&!segmentBlocked(p,enemy,room.obstacles,3));
}
export function shotPreparation(run){
 const p=run?.player,element=p?.fire?'fire':p?.poison?'poison':p?.frost?'frost':p?.chain?'chain':p?.precision?'precision':null;
 if(!element||!heroPreparingShot(run))return null;
 return {element,charge:1-run.attack/.18};
}
function box(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h);}
function line(c,points,color,width=2){c.strokeStyle=color;c.lineWidth=width;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();}
function diamond(c,x,y,r,color){for(let i=-r;i<=r;i+=2)box(c,x-(r-Math.abs(i)),y+i,(r-Math.abs(i))*2+2,2,color);}
function pose(e,time,attack=0,stride=.16){
 let p=motion.get(e);if(!p){p={x:e.x,y:e.y,time,walk:0,face:1,attack,release:-10};motion.set(e,p);}
 if(time!==p.time){const d=Math.hypot(e.x-p.x,e.y-p.y);if(d>.05&&d<40){p.walk+=d*stride;if(Math.abs(e.x-p.x)>.1)p.face=Math.sign(e.x-p.x);}if(attack>p.attack+.02)p.release=time;p.moving=d>.05&&d<40;p.x=e.x;p.y=e.y;p.time=time;p.attack=attack;}
 return {...p,step:p.moving?Math.round(Math.sin(p.walk)*3):0,recoil:heroShots.has(e)?heroShotRecoil(e,time):Math.max(0,1-(time-p.release)/.2)};
}
// The dedicated roll renderer bypasses the ordinary actor renderer. Keep its
// position/facing baseline current without counting a dash as walking strides.
export function observeHeroRoll(run,time,roll=run?.roll){
 if(!roll||!run?.player)return;
 pose(run.player,time,run.attack||0,.09);
 const p=motion.get(run.player);p.x=run.player.x;p.y=run.player.y;p.time=time;p.walk=0;p.moving=false;p.release=-Infinity;
 if(Math.abs(roll.x)>.1)p.face=Math.sign(roll.x);
 heroShots.set(run.player,-Infinity);
 heroShotFaces.delete(run.player);
 return {...p,recoil:0};
}
function bow(c,x,y,pull=0){line(c,[[x,y-15],[x+5,y-11],[x+8,y],[x+5,y+11],[x,y+15]],ink,5);line(c,[[x,y-15],[x+5,y-11],[x+8,y],[x+5,y+11],[x,y+15]],'#c9a066',3);line(c,[[x,y-15],[x-pull,y],[x,y+15]],'#efe0b6',1);box(c,x-10-pull,y-1,23,2,'#f4deb0');diamond(c,x+14,y,3,'#d9e8df');}
export function drawPixelActor(c,e,time=0,run=null,reduced=false){
 if(drawSkeletonSprite(c,e,time,reduced)||drawSupportSprite(c,e,time,reduced)||drawPursuerSprite(c,e,time,reduced)||drawAmbusherSprite(c,e,time,reduced)||drawRingcasterSprite(c,e)||drawStraferSprite(c,e,time,reduced))return;
 const hero=e.type==='player',boss=e.type==='boss',p=pose(hero&&run?run.player:e,time,hero?run?.attack||0:0,hero?.09:.16),red=!!run?.key;
 c.save();c.translate(Math.round(e.x),Math.round(e.y));
 box(c,boss?-30:-15,17,boss?60:30,5,'#0005');
 if(hero){
  const shot=p.recoil>0&&heroShotProjectile(run);
  const shotFace=heroShots.has(run?.player)?heroShotFacing(run.player,time,shot):shot&&Math.abs(shot.vx)>20?Math.sign(shot.vx):0;
  if(shotFace){p.face=shotFace;const history=motion.get(run.player);if(history)history.face=p.face;}
  const preparing=shotPreparation(run);
  c.scale(p.face,1);const casting=run&&drawHeroCast(c,run.player,p,time,{reduced});
  const hit=run&&heroPresentationPose(run.player,{reduced})?.kind==='hit';
  const landing=run?heroLandingFrame(run,run.floors?.[run.floor]?.[run.room],{blocked:!!heroCastPose(run.player,time,{reduced})||p.moving||p.recoil>0||heroPreparingShot(run)||!!hit,reduced}):null;
  const landed=landing!==null&&drawReferenceHeroLanding(c,landing);
  if(!casting&&!landed&&!(run&&run.player.hp>0&&drawReferenceHero(c,p,{preparing:heroPreparingShot(run),hit,reduced})))drawHero(c,p,time,bow);if(preparing&&!casting){c.save();c.translate(29,-2);drawElementNock(c,preparing.element,preparing.charge);c.restore();}
 }else if(boss){
  const attack=bossPose(e);c.translate(0,attack.bodyY-attack.lift);
  if(!drawWardenSprite(c,e,p,attack,red,{reduced,staticPose:!run,awakening:run?.floors[run.floor][run.room].wardenArrival||0,rising:run?.floors[run.floor][run.room].wardenRise||0})){
  box(c,-25,-22,50,43,ink);box(c,-22,-20,44,39,red?'#763a47':'#454654');
  for(const side of [-1,1]){box(c,side<0?-26:10,16,16,13,'#282b35');box(c,side<0?-31:18,-22,17,21,'#988778');box(c,side<0?-29:20,-21,13,4,'#c7b697');box(c,side<0?-30:24,-44,6,23,'#d0b783');box(c,side<0?-34:28,-47,6,8,'#f0d49b');}
  box(c,-20,-38,40,25,ink);box(c,-17,-35,34,19,'#756c71');box(c,-17,-35,34,4,'#aba08e');box(c,-12,-26,24,6,'#252632');box(c,-10,-25,6,3,'#ffc087');box(c,5,-25,6,3,'#ffc087');box(c,-3,-35,6,22,'#a99377');
  for(let i=0;i<3;i++){box(c,-18,-12+i*9,36,6,'#726774');box(c,-17,-12+i*9,34,2,'#97868b');}diamond(c,0,-7,6,'#e0b06e');diamond(c,0,-7,2,'#fff1b2');
  // A lopsided, weathered cuirass and a broken visor distinguish the warden.
  box(c,-30,-19,12,28,'#493c3c');box(c,-27,-18,7,4,'#a66b4c');box(c,19,-16,10,33,'#65534a');box(c,21,-13,5,2,'#b58860');
  box(c,-14,-37,7,3,'#bc8963');box(c,7,-34,9,2,'#473a3b');box(c,9,-32,2,6,'#c3926e');box(c,-13,-26,6,2,'#d5b496');
  box(c,-16,3,11,3,'#994d3e');box(c,7,12,9,2,'#a0694a');box(c,-5,16,10,3,'#4e3537');
  // Cold iron visor, oxidized left shoulder, and a warmer right pauldron read as three materials.
  box(c,-29,-15,8,2,'#795848');box(c,-27,-10,3,14,'#a16d50');box(c,-24,4,5,2,'#c18b62');
  box(c,21,-10,7,2,'#aa927a');box(c,23,-5,3,18,'#453f42');
  for(const x of [-12,-2,9])box(c,x,-34,2,2,'#d1c3a5');
  box(c,-10,-22,4,1,'#ffe0af');box(c,6,-22,4,1,'#ffe0af');
  box(c,-11,-1,22,2,'#2d3038');box(c,-8,0,4,2,'#b79b7e');box(c,5,0,4,2,'#b79b7e');
  c.save();c.translate(-34,-5-(attack.stage==='air'?30:attack.charge*24));c.rotate(attack.weapon);box(c,-3,-10,5,39,'#8d704a');box(c,-11,-23,22,17,ink);box(c,-9,-21,18,12,'#a6a397');box(c,-7,-21,14,3,'#dad4b0');c.restore();if(attack.stage==='windup'){diamond(c,0,-7,3+Math.round(attack.charge*2),'#fff0b9');}

  }
 }else if(drawGruntSprite(c,e,p,run,{reduced})){
  // The approved raster includes its own clothing and weapon.
 }else{
  c.scale(p.face,1);const cloth=red?'#9b4654':({archer:'#675981',charger:'#8d7152',scatter:'#977052',chaser:'#607b6d',ringcaster:'#854b72',ambusher:'#894b59',strafer:'#865569'})[e.type]||'#516175';
  box(c,-10,10+p.step,8,11,ink);box(c,3,10-p.step,8,11,ink);box(c,-8,12+p.step,5,5,'#777365');box(c,4,12-p.step,5,5,'#777365');
  box(c,-13,-12,26,28,ink);box(c,-11,-10,22,24,cloth);box(c,-8,-8,4,19,'#ffffff23');box(c,5,-8,5,21,'#0003');box(c,-12,7,24,4,'#352d31');box(c,-2,7,4,4,'#c6a574');
  box(c,-10,-24,20,17,ink);box(c,-8,-22,16,13,cloth);box(c,-5,-20,12,3,'#afac91');box(c,-6,-16,14,5,'#1b2028');box(c,-4,-15,3,2,red?'#ffb1a0':'#f1cf93');box(c,4,-15,3,2,red?'#ffb1a0':'#f1cf93');
  // Class marks stay inside the existing silhouette and leave attack warnings unobscured.
  box(c,-9,-8,18,2,'#11172088');box(c,-7,-5,3,12,'#ffffff20');
  if(e.type==='archer'||e.type==='strafer'){box(c,-12,-26,24,3,'#363544');box(c,-10,-28,20,2,'#95839d');box(c,-5,-4,10,2,'#c4aa8b');box(c,-9,10,18,2,'#4b3c4f');}
  if(e.type==='charger'){box(c,-10,-4,20,3,'#a58966');box(c,-7,0,4,7,'#4d4035');box(c,3,0,4,7,'#4d4035');box(c,-8,-22,16,2,'#d1bc92');}
  if(e.type==='scatter'){box(c,-8,-4,17,2,'#c09a68');box(c,-7,1,14,4,'#604438');box(c,-10,-22,20,2,'#d2af79');}
  if(e.type==='chaser'||e.type==='ambusher'){box(c,-11,-13,6,18,'#273c3c');box(c,5,-11,5,16,'#9fa797');box(c,-8,-23,16,2,'#b3b39c');}
  if(e.type==='archer'||e.type==='strafer')bow(c,16,-2);
  else if(e.type==='charger'){box(c,-15,-28,5,17,'#d8c399');box(c,11,-28,5,17,'#d8c399');box(c,15,-5,4,26,'#80654a');box(c,12,-14,10,13,'#bcb8a1');box(c,12,-14,3,12,'#ece4bd');}
  else if(e.type==='scatter'){box(c,8,-3,14,12,'#b49963');box(c,19,-1,7,8,'#343b43');box(c,20,0,3,6,'#e9ba7e');}
  else if(e.type==='chaser'||e.type==='ambusher'){box(c,14,-8,3,24,'#b9c6b7');box(c,12,9,8,3,'#c5a063');box(c,14,13,3,8,'#675039');}
  else{box(c,16,-24,3,43,'#a08a69');diamond(c,17,-25,6,red?'#f3a1b2':'#ba9de2');}
 }
 c.restore();
}
export function drawWorldDetails(c,s,r,reduced=false){
 const t=s.elapsed,group=Math.floor(s.floor/2),accent=s.floor>=8?(s.floor===8?'#73504a':'#665069'):['#6e8066','#827499','#899257','#96806a'][group]||'#728473';c.save();
 // Quiet floor detail, kept underneath entities and every combat telegraph.
 if(!(s.floor===0&&environmentArtLoaded()||s.floor===1&&guardHallLoaded()||s.floor===2&&archiveLoaded()||s.floor===3&&prismHallLoaded()||isInfestedFloor(s.floor)&&infestedHallLoaded()||isUpperHallFloor(s.floor)&&upperHallLoaded(s.floor)))for(let i=0;i<65;i++){const x=40+(i*137+s.floor*43)%865,y=55+(i*79+s.floor*17)%425;box(c,x,y,5+i%7,1,'#a4a79513');if(i%6===0){box(c,x,y,2,6,'#0a12193b');box(c,x+2,y+5,7,2,'#0a12193b');}}
 if(!(s.floor===0&&environmentArtLoaded()||s.floor===1&&guardHallLoaded()||s.floor===2&&archiveLoaded()||s.floor===3&&prismHallLoaded()||isInfestedFloor(s.floor)&&infestedHallLoaded()||isUpperHallFloor(s.floor)&&upperHallLoaded(s.floor)))for(const x of [32,918])for(let y=80;y<470;y+=75){box(c,x,y,10,31,'#151e23');box(c,x-2,y,14,4,accent);box(c,x+2,y+5,3,22,'#ffffff18');box(c,x-2,y+29,14,4,'#263438');}
 if(s.floor===0&&environmentArtLoaded())for(const x of [13,947])for(const y of [160,400])drawEnvironmentProp(c,3,x,y,22);
 c.restore();
}
function chest(c,x,y,used,age=Infinity){box(c,x-19,y-2,38,28,ink);box(c,x-17,y,34,23,used?'#514534':'#825a38');box(c,x-15,y+2,30,7,used?'#71634b':'#bf9354');box(c,x-17,y+10,34,3,ink);for(const dx of [-12,9]){box(c,x+dx,y,3,23,'#c2a363');box(c,x+dx,y+3,2,2,'#eee0aa');}box(c,x-3,y+9,6,8,'#e7c77c');box(c,x-1,y+12,2,3,ink);if(used){const lift=Math.round(12*Math.min(1,age/.25));box(c,x-15,y+1,30,8,'#171c22');box(c,x-17,y-lift,34,7,'#806443');box(c,x-15,y-lift+1,30,2,'#bca16b');for(const dx of [-12,9])box(c,x+dx,y-lift,3,7,'#c2a363');}}
const royalReliquary=typeof Image==='undefined'?null:new DeferredImage();
if(royalReliquary)royalReliquary.src=new URL('../../assets/images/royal-reliquary-v1.png',import.meta.url).href;

function drawRoyalReliquary(c,r,reduced,transition){
 const {x,y}=royalReliquaryPoint,age=transition?.kind==='return'&&transition.fresh&&transition.mordo?transition.elapsed-.56:Infinity;
 const open=r.used&&(reduced||age>=0),lit=open&&!r.relicClaimed&&r.relicOffers?.length;
 if(lit){
  const flare=reduced?0:Math.max(0,1-age/.55);
  const glow=c.createRadialGradient(x,y+18,8,x,y+18,78);
  glow.addColorStop(0,'rgba(245,173,91,'+(.4+flare*.38)+')');glow.addColorStop(1,'#f5ad5b00');
  c.fillStyle=glow;c.fillRect(x-78,y-35,156,130);
 }
 c.save();
 if(!lit)c.filter=open?'brightness(0.68) saturate(0.72)':'brightness(0.78)';
 if(royalReliquary?.naturalWidth===232&&royalReliquary.naturalHeight===112){
  c.imageSmoothingEnabled=false;c.drawImage(royalReliquary,open?116:0,0,116,112,x-58,y-98,116,112);
 }else chest(c,x,y-20,open);
 c.restore();
 if(!reduced&&lit&&age<.9){
  c.save();c.globalAlpha*=1-age/.9;
  for(let i=0;i<16;i++){
   const side=i%2?1:-1,spread=10+i*2;
   box(c,Math.round(x+side*spread*(.45+age)),Math.round(y-28-(18+i*2)*age+i%3*4),i%4===0?4:2,i%4===0?4:2,i%4===0?'#c095e5':'#ffdc94');
  }
  c.restore();
 }
}
export function drawObjectDetails(c,s,r,reduced=false,transition=null){c.save();const t=s.elapsed;
 for(const o of r.obstacles||[]){if(o.type==='wall'||s.floor===2&&archiveLoaded()&&isArchiveObstacle(o)||s.floor===3&&prismHallLoaded()&&isPrismHallObstacle(o)||isInfestedFloor(s.floor)&&infestedHallLoaded()&&isInfestedHallObstacle(o)||isUpperHallFloor(s.floor)&&upperHallLoaded(s.floor)&&isUpperHallObstacle(o))continue;const {x,y,w,h}=o;box(c,x+3,y+h-3,w-6,2,'#141c2580');if(o.type==='rock'){box(c,x+9,y+9,Math.max(3,w-23),2,'#cad1af77');line(c,[[x+w*.6,y+8],[x+w*.5,y+h*.4],[x+w*.65,y+h*.6]],'#283b37',2);box(c,x+3,y+h-11,9,5,'#4a624a');}if(o.type==='bookshelf'){for(let row=0;row<2;row++)for(let j=0;j<Math.floor((w-12)/10);j++)box(c,x+9+j*10,y+11+row*23,4,2,'#d7bd7e');}if(o.type==='table'){box(c,x+w/2+2,y+14,8,1,'#6a6557');box(c,x+10,y+8,5,9,'#d8c39a');box(c,x+11,y+5,3,4,'#ffcf7b');}}
 const royal=royalReliquaryRoom(s,r);
 if(royal)drawRoyalReliquary(c,r,reduced,transition);
 if(r.type==='event')drawTrialKeeper(c,objectPoint(r).x,objectPoint(r).y,r,t,reduced);
 if(drawEnvironmentFacilities(c,s,r,reduced,royal)){c.restore();return;}
 if(!royal&&s.key&&s.campaign==='expanded'&&s.floor===s.floors.length-1&&r.type==='boss'&&r.used&&r.relicOffers?.length&&!r.relicClaimed){
  const point=objectPoint(r);
  chest(c,point.x,point.y-20,false);
 }
 if(r.hasChest){const q=objectPoint(r,true);chest(c,q.x,q.y-20,r.chestUsed,interactionAge(s,r,'chest'));}
 const q=objectPoint(r);c.translate(q.x-480,q.y-115);
 if(r.type==='treasure'){
  const q=objectPoint(r);
  chest(c,q.x,q.y-20,r.used,interactionAge(s,r,'chest'));
 }
 if(r.type==='shrine'){box(c,457,121,46,7,'#242532');box(c,460,119,40,3,'#a396a0');box(c,472,92,3,23,'#ffffff25');diamond(c,480,102,6,r.used?'#726c81':'#d3adf0');diamond(c,480,101,2,'#f2dbff');for(const x of [458,502]){box(c,x-2,108,4,12,'#d8c59e');if(!r.used)box(c,x-1,103-Math.floor(t*5)%2,2,5,'#e9a7ff');}}
 if(r.type==='fountain'){box(c,456,121,48,4,'#384e59');box(c,462,102,36,2,r.used?'#526565':'#afd8d2');if(!r.used){for(let i=0;i<3;i++){const x=465+(i*11+Math.floor(t*9))%30;box(c,x,109+i%2*5,6,1,'#ceeee3');}box(c,478,89,4,15,'#78bdbd');box(c,479,88,2,12,'#d3f5ed');}}
 if(['up','down','exit'].includes(r.type)){for(let i=0;i<5;i++){box(c,458+i*3,90+i*7,43-i*6,1,'#d6ceb077');box(c,455+i*3,91+i*7,2,4,'#273735');}box(c,451,87,4,39,'#4e5d58');box(c,505,87,4,39,'#4e5d58');box(c,450,85,6,3,'#a5ac8c');box(c,504,85,6,3,'#a5ac8c');}
 c.restore();}
export function drawProjectile(c,b,time=0,player={},reduced=false){if(b.delay>0)return;if(drawSkeletonProjectile(c,b))return;const [color,light]=palettes[b.element]||[({sunFairy:'#ff993f',snowFairy:'#99ddff',stormFairy:'#ffe16a',turret:'#cfb786'})[b.passive]|| (b.demonIce?'#85e6ff':b.frostArrow?'#8bd5f4':b.dark?'#c792ee':b.ricochet?'#74e1dd':b.poisonShot?'#d59bea':b.enemy?'#ed8877':b.seeker?'#bfdaee':'#d9c492'),b.frostArrow?'#e7fbff':'#fff2cd'];
 c.save();c.translate(Math.round(b.x),Math.round(b.y));c.rotate(Math.atan2(b.vy??0,b.vx??1));
 if(b.frostShard&&!b.enemy){c.scale(.5,.5);c.globalAlpha*=.75;}
 if(drawVeraArrow(c,b,time,reduced)||drawHostileProjectile(c,b,time,reduced)){}else if(b.enemy){const size=b.demonIce?5:b.poisonShot==='orb'?6:3;diamond(c,0,0,size+1,ink);diamond(c,0,0,size,color);box(c,-1,-1,2,2,light);}
 else if(drawFairyProjectile(c,b,reduced)){}else{box(c,-17,-2,14,4,color+'44');box(c,-10,-1,16,2,light);diamond(c,5,0,b.frostShard?4:3,color);box(c,-9,-3,3,2,color);box(c,-9,2,3,2,color);
  if(b.element){c.save();drawSkillTrail(c,b.element,b.weapon||player,time,reduced);drawSynergyTrail(c,b.element,b.weapon||player,time,reduced);c.restore();
   if(b.element==='chain')line(c,[[-20,0],[-14,-4],[-11,2],[-5,-2]],color,1);
   if(b.element==='fire'){box(c,-7,-3,9,6,color);box(c,-3,-1,7,2,light);box(c,-11,-2,4,3,'#e64f36');}
   if(b.element==='frost'){diamond(c,3,0,4,color);line(c,[[-3,0],[7,0]],light,1);box(c,-12,-4,2,8,color+'88');box(c,-15,-1,8,2,color+'88');}
   if(b.element==='poison'){diamond(c,3,0,4,color);box(c,1,-2,3,2,light);box(c,-9,3,3,3,color);}
   if(b.element==='precision'){box(c,-8,-1,14,2,'#e8d6a6');diamond(c,6,0,3,'#f9e8bc');box(c,-12,-3,3,2,'#b39768');box(c,-12,2,3,2,'#b39768');}
  }
 }c.restore();}
export function drawImpact(c,f){
 if(f.text||f.thunder||f.slash)return;const progress=Math.max(0,Math.min(1,1-f.t));c.save();c.globalAlpha=Math.max(0,Math.min(1,f.t));
 if(f.toX!==undefined){const dx=f.toX-f.x,dy=f.toY-f.y,len=Math.hypot(dx,dy)||1;const pts=[];for(let i=0;i<=8;i++){const jitter=i===0||i===8?0:(i%2?1:-1)*6;pts.push([f.x+dx*i/8-dy/len*jitter,f.y+dy*i/8+dx/len*jitter]);}line(c,pts,f.color||'#baacff',4);line(c,pts,'#f4efff',1);}
 else if(Number.isFinite(f.r)){for(let i=0;i<8;i++){const a=i*Math.PI/4,rad=f.r*progress;box(c,f.x+Math.cos(a)*rad-2,f.y+Math.sin(a)*rad-2,3,3,f.color||'#f7d7a5');}}
 c.restore();}
export function drawSpellDetails(c,r,time){c.save();
 for(const e of r.enemies)if(e.hp>0&&e.slow>0&&(e.slowFactor??1)<1&&!(e.frozen>0)){
  const x=Math.round(e.x),y=Math.round(e.y-48);c.fillStyle='#15232be6';c.fillRect(x-7,y-7,14,14);c.strokeStyle='#c4f3ff';c.lineWidth=2;c.beginPath();c.moveTo(x-4,y);c.lineTo(x+4,y);c.moveTo(x,y-5);c.lineTo(x,y+5);c.moveTo(x-3,y-3);c.lineTo(x+3,y+3);c.moveTo(x-3,y+3);c.lineTo(x+3,y-3);c.stroke();
 }
 for(const e of r.enemies){if(e.frozen>0){for(const side of [-1,1]){line(c,[[e.x+side*16,e.y+12],[e.x+side*12,e.y-20],[e.x+side*5,e.y-12]],'#d1f5ff',2);}}if(e.poisonStacks?.length){for(let i=0;i<3;i++){const y=e.y+10-(time*15+i*11)%28;box(c,e.x-13+i*12,y,3,3,'#9ce17899');}}}
 c.restore();}
export function drawArmorDetail(c,time=0,royal=false){
 box(c,-9,-30,18,2,'#e4d2bb77');box(c,-11,-18,22,3,ink);box(c,-8,-15,16,3,'#dfc6a366');
 for(const side of [-1,1]){box(c,side<0?-19:12,-16,6,3,'#ead6bc88');box(c,side<0?-19:14,-10,3,6,'#191d2e');box(c,side<0?-9:5,14,4,7,'#a69aaa55');}
 for(let i=0;i<3;i++)box(c,-8,-5+i*6,16,1,'#c4aec14d');box(c,-12,10,24,3,'#181c29');diamond(c,0,11,3,royal?'#edc785':'#b4a1d3');
 if(royal){box(c,-14,-39,28,2,'#f7db93');diamond(c,0,-37,3,'#f5c9ed');for(let i=0;i<3;i++)box(c,-16+i*13,22+Math.round(Math.sin(time*3+i)*2),5,3,'#bd875e');}
}
export function drawCrystalBody(c,e,time=0,options={}){const attack=bossPose(e);c.save();c.translate(Math.round(e.x),Math.round(e.y));c.scale(e.scale??1,e.scale??1);
 if(drawPrismSprite(c,e,time,options)){c.restore();return;}
 box(c,-29,17,58,7,'#0005');box(c,-27,-18,54,37,ink);box(c,-25,-16,50,32,e.escapeDepth?'#7b3b61':'#423c60');
 for(const side of [-1,1]){box(c,side<0?-27:17,-16,10,29,'#817196');box(c,side<0?-26:18,-16,8,3,'#c9b5ce');for(let i=0;i<3;i++)box(c,side<0?-24:20,-9+i*8,3,3,'#c9a4ef');}
 const y=-12+Math.round(Math.sin(time*2.4)*2)-Math.round(attack.charge*9)+attack.bodyY;diamond(c,0,y,23,ink);diamond(c,0,y,20,e.escapeDepth?'#e087ac':'#71b8c3');
 for(let i=0;i<18;i+=2)box(c,-i/2,y-18+i,i/2+1,2,'#d5f5ea');line(c,[[0,y-19],[0,y+18],[16,y]],'#f2f7ff',1);diamond(c,0,y,attack.stage==='strike'?8:5,attack.stage==='strike'?'#fff7d5':'#f1e4ff');
 line(c,[[-15,y-5],[-4,y-16],[8,y-9]],'#f0ffff99',1);line(c,[[-10,y+12],[4,y+7],[14,y+2]],'#354f6b',2);
 for(let i=0;i<3;i++){const a=(attack.stage==='idle'?time*.8:attack.charge*1.5+(e.prismShot||0)*.5)+i*Math.PI*2/3,orbit=attack.stage==='recover'?27:34+attack.charge*9,x=Math.cos(a)*orbit,z=Math.sin(a)*12-10;diamond(c,x,z,7,ink);diamond(c,x,z,5,attack.stage==='strike'?'#fff0cf':'#a5a3d0');box(c,x-2,z-3,3,2,'#e7faff');}
 for(const side of [-1,1]){diamond(c,side*22,y+13,5,'#51617b');box(c,side*22-1,y+10,2,5,'#c2d9dd');}c.restore();}
export function drawOrganicBody(c,e,r,time=0,room={},options={}){const attack=bossPose(e,room);c.save();c.translate(Math.round(e.x),Math.round(e.y));const red=!!e.escapeDepth;
 if(drawSlimeSprite(c,e,time,attack,options)){c.restore();return;}
 if(e.type==='flower'&&drawFlowerSprite(c,e,time,room,options)){
  // The approved rooted flower uses cached idle/open tops and a fixed root base.
 }else if(e.type==='flower'){
  box(c,-4,-4,8,27,'#374e38');box(c,-1,-3,3,25,'#849458');for(const side of [-1,1]){box(c,side<0?-16:4,12,12,4,'#69834b');box(c,side<0?-12:6,8,8,5,'#405d3c');}
  for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.sin(time*2)*.06,x=Math.cos(a)*13,y=-12+Math.sin(a)*11;diamond(c,x,y,9,ink);diamond(c,x,y,7,red?'#c96669':'#88945d');diamond(c,x-1,y-2,3,red?'#f5a38a':'#bfbd77');}diamond(c,0,-12,8,'#342f39');box(c,-5,-15,10,7,'#d7ad71');box(c,-4,-13,2,3,ink);box(c,2,-13,2,3,ink);
 }else{
  const pulse=e.frozen>0?0:Math.sin(time*3+(e.id||0))*.035,ry=r*(.72+pulse-attack.charge*.1+attack.release*.07),rx=r*(1-pulse),body=red?'#b85b64':'#6b9d65';
  for(let y=-Math.ceil(ry/2)*2;y<=ry;y+=2){const width=Math.sqrt(Math.max(0,1-(y/ry)**2))*rx;box(c,-width-2,y,width*2+4,2,ink);box(c,-width,y,width*2,2,y>ry*.4?(red?'#833a51':'#3d6d54'):body);}
  box(c,-r*.55,-ry*.55,r*.42,3,red?'#f2a290':'#bad99b');box(c,-r*.65,-ry*.3,r*.18,3,'#ffffff77');box(c,-r*.36,-5,4,6,ink);box(c,r*.22,-5,4,6,ink);box(c,-r*.34,-5,2,2,'#fff3c7');box(c,r*.24,-5,2,2,'#fff3c7');box(c,-3,4,6,attack.stage==='strike'?7:attack.stage==='windup'?3+Math.round(attack.charge*3):2,ink);if(attack.stage==='strike')box(c,-2,6,4,3,'#c3e58f');
  if(e.variant==='slime'){
   diamond(c,0,11,Math.max(4,Math.round(r/5)),red?'#ed9bad':'#b9cb75');diamond(c,0,11,Math.max(2,Math.round(r/9)),red?'#ffe2c5':'#e5eaa8');
   for(let i=0;i<3;i++){const bx=(i-1)*Math.round(r*.48),by=-Math.round(r*.27)+i*5;diamond(c,bx,by,3+i%2,red?'#dc8490':'#9fca88');box(c,bx-1,by-2,2,2,'#ffffff70');}
   const broken=e.stage>0||e.splitCount>0;for(let i=0;i<3;i++){const x=-10+i*8;box(c,x,-ry-3-(i===1?4:0),5,7,broken&&i===2?'#8b6e5c':'#ccb978');box(c,x+1,-ry-2-(i===1?4:0),2,2,'#f3db99');}
   if(broken){box(c,-r*.7,ry*.42,8,3,'#85ba7b');box(c,r*.48,ry*.35,6,4,'#7caf73');}
  }
 }c.restore();}
export function drawTurretDetail(c,t,time){
 c.save();c.translate(t.x,t.y);box(c,-14,13,28,4,'#171c24');for(const side of [-1,1]){box(c,side<0?-13:8,7,5,8,'#786247');box(c,side<0?-12:9,8,2,3,'#cbbb8a');}c.rotate(t.aim||0);
 box(c,-9,-4,28,8,'#372e2a');box(c,-9,-3,27,2,'#e0c889');box(c,3,1,14,2,'#8e7553');box(c,-4,-7,5,14,'#ba9861');diamond(c,-2,0,3,'#e5dfa6');box(c,15,-1,8,2,'#e9e8d3');
 for(const side of [-1,1])box(c,-8,side*12-2,4,4,'#e0bf7c');c.restore();
}
export function drawDoorFrame(c,x,y,side,locked,floor=1){if(floor===0&&drawHallDoor(c,x,y,side,locked)||floor===1&&drawGuardHallDoor(c,x,y,side,locked)||floor===2&&drawArchiveDoor(c,x,y,side,locked)||floor===3&&drawPrismHallDoor(c,x,y,side,locked)||isInfestedFloor(floor)&&drawInfestedHallDoor(c,x,y,side,locked)||isUpperHallFloor(floor)&&drawUpperHallDoor(c,x,y,side,locked,floor))return;c.save();const w=side?29:80,h=side?70:35;
 if(side){for(const dy of [-6,h]){box(c,x,y+dy,w,6,'#171e24');box(c,x,y+dy,w,2,'#858674');}if(locked){for(let i=0;i<4;i++)box(c,x+4,y+8+i*16,15,3,'#ccb27b');box(c,x+10,y+29,8,12,'#493d34');}}
 else{for(const dx of [-7,w]){box(c,x+dx,y,7,h,'#171e24');box(c,x+dx,y,3,h,'#858674');}if(locked){for(let i=0;i<5;i++)box(c,x+6+i*15,y+3,3,17,'#c2a16e');box(c,x+35,y+5,10,11,'#493d34');box(c,x+39,y+8,2,4,'#dbc086');}}
 c.restore();}

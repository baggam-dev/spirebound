import {strokeWarning} from './threat-contours.js';
import {bossAtlas} from './boss-atlas.js';
import {remnantMotion} from './boss-motion.js';
import {remnantSplitProgress} from './remnant-split-reveal.js';
import {remnantActorScale,remnantOwnsAttack} from '../world/remnant-hunt.js';
import {drawSoftField} from './ground-visuals.js';
const atlas=bossAtlas('sealed-remnant-parts-v1.png',[[110,84],[100,84],[120,76],[110,72],[120,76],[290,185]]);
const wholeAtlas=bossAtlas('sealed-remnant-whole-v2.png',[[145,146],[145,144],[145,148],[145,145],[145,148],[145,116]]);
const fragmentAtlas=bossAtlas('sealed-remnant-fragments-v2.png',[[108,84],[99,84],[105,76],[92,73],[111,76],[99,83]]);
export const remnantSpriteReady=Promise.all([atlas.ready,wholeAtlas.ready,fragmentAtlas.ready]).then(()=>true);
export const remnantSpriteState=()=>({...atlas.state(),wholeReady:wholeAtlas.state().ready,fragmentsReady:fragmentAtlas.state().ready});
const parts=['hand','foot','eye','nose','mouth','core'];
const wholePoses={coreStomp:1,coreGaze:2,coreDraw:3,corePulse:3,coreFistLeft:4,coreFistRight:4};

function drawWholeRemnant(c,e,room,reduced,staticPose){
 const battle=room?.remnantBattle;
 if((battle?.version!==2&&!e.remnantWhole)||wholeAtlas.frames.length!==6)return false;
 const state=battle?.coreChain,attack=state?.attack||battle?.coreFlash;
 const exposed=state?.stage==='recover'&&state.chain==='fists';
 const pose=staticPose?0:exposed?5:wholePoses[attack?.kind]??0;
 const frame=wholeAtlas.frames[pose];
 c.save();c.translate(Math.round(e.x),Math.round(e.y));
 c.fillStyle='#100d1988';c.beginPath();c.ellipse(0,17,42,11,0,0,Math.PI*2);c.fill();
 if(!reduced&&!staticPose&&attack?.kind==='coreFistRight'&&!exposed)c.scale(-1,1);
 c.imageSmoothingEnabled=false;c.drawImage(frame,-Math.round(frame.width/2),22-frame.height);
 if(!staticPose&&exposed&&e.opening>0){
  const chest=22-frame.height*.61;
  drawSoftField(c,0,chest,22,'#f1b5ec',.8);
  c.fillStyle='#ffdbab';
  c.fillRect(-2,Math.round(chest)-2,4,4);
 }
 c.restore();
 return true;
}

export function drawRemnant(c,e,time=0,{attack=null,reduced=false,staticPose=false,room=null}={}){
 if(e.remnantVersion!==1||atlas.frames.length!==6)return false;
 const index=parts.indexOf(e.part),battle=room?.remnantBattle;
 const fragment=index>=0&&index<5&&(battle?.version===2||e.remnantPartArt===true);
 const poseAttack=attack??battle?.flashes?.findLast(a=>remnantOwnsAttack(e,a));
 const fist=fragment&&!staticPose&&e.part==='hand'&&poseAttack?.kind==='fistDash';
 const f=(fragment?fragmentAtlas.frames[fist?5:index]:null)??atlas.frames[index];if(!f)return false;
 const core=index===5,m=remnantMotion(e,room,attack,{reduced,staticPose}),progress=attack?Math.min(1,1-attack.time/1.1):0;
 if(core&&e.remnantHuntVersion===1){
  if(drawWholeRemnant(c,e,room,reduced,staticPose))return true;
  c.save();c.translate(Math.round(e.x),Math.round(e.y));c.imageSmoothingEnabled=false;
  // Keep the approved stone bust and existing feet; add articulated stone legs.
  for(const side of [-1,1]){const x=side*24;c.fillStyle='#62574e';c.fillRect(x-9,0,18,30);c.fillStyle='#b4a477';c.fillRect(x-6,3,12,7);c.fillRect(x-6,17,12,6);const foot=atlas.frames[1];c.drawImage(foot,x-23,20,46,34);}
  c.drawImage(f,-85,-82,170,110);c.restore();return true;
 }
 c.save();c.translate(Math.round(e.x),Math.round(e.y));c.imageSmoothingEnabled=false;
 c.scale(remnantActorScale(e),remnantActorScale(e));
 const reveal=room?.remnantBattle?.splitReveal;
 if(reveal&&!reduced&&!staticPose)c.globalAlpha*=Math.min(1,.52+remnantSplitProgress(reveal)*.68);
 if(fragment&&['hand','foot','eye'].includes(e.part)&&e.id%2===1)c.scale(-1,1);
 if(!reduced&&!staticPose&&attack?.duration){
  const phase=Math.max(0,1-attack.time/attack.duration);
  if(attack.kind==='footStamp')m.lift+=Math.round(Math.sin(phase*Math.PI)*57);
  if(attack.kind==='footSweep')m.tilt+=phase*.95;
  if(attack.kind==='fistDash')m.squash+=phase*.2;
  if(attack.kind==='eyeBlink'&&phase<.38)c.globalAlpha*=Math.max(.12,1-phase/.38);
  if(attack.kind==='mouthBite')c.scale(1+.16*phase,1+.23*phase);
 }
 if(core&&!staticPose){c.fillStyle='#505451';c.fillRect(-150,-5,300,24);c.strokeStyle='#242d2d';for(let i=0;i<8;i++)c.strokeRect(-150+i*38,-5,38,24);}
 // Atlas holds a neutral statue; motion belongs to the separate presentation layer.
 if(core){
  // Split the neutral bust at its elbows so a sweep moves an arm, not the wall
  // or the entire statue. Keep the upper torso and middle chest stationary.
  const w=f.width,h=f.height,cut=Math.floor(h*.52),sideW=Math.floor(w*.3),middle=w-2*sideW,top=-100;
  c.drawImage(f,0,0,w,cut,-w/2,top,w,cut);
  c.drawImage(f,sideW,cut,middle,h-cut,-w/2+sideW,top+cut,middle,h-cut);
  for(const side of [-1,1]){
   const sx=side<0?0:w-sideW,hinge=side<0?-w/2+sideW:w/2-sideW;
   const turn=m.arms[side<0?0:1];
   // Carry a short elbow overlap through the hinge so rotation cannot expose
   // the straight crop edge between the moving forearm and fixed upper arm.
   const overlap=18;
   c.save();c.translate(hinge,top+cut);c.rotate(turn);c.drawImage(f,sx,cut-overlap,sideW,h-cut+overlap,side<0?-sideW:0,-overlap,sideW,h-cut+overlap);c.restore();
  }
 }else if(e.part==='hand'||e.part==='foot'){
  c.translate(Math.cos(m.aim)*m.lunge,Math.sin(m.aim)*m.lunge);c.translate(0,22);c.rotate(m.tilt);c.scale(1+m.squash*.65,1-m.squash);c.drawImage(f,-f.width/2,-f.height-m.lift);
  c.translate(0,-22);
 }else{c.rotate(reduced||staticPose?0:attack?.06*progress:0);c.drawImage(f,-f.width/2,22-f.height);}
 if(!staticPose&&e.part==='mouth'&&attack?.kind==='mouthTongue'){
  c.strokeStyle='#c6a45f';c.lineWidth=5.6;c.setLineDash([9,4]);c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(attack.aim)*Math.min(100,progress*120),Math.sin(attack.aim)*Math.min(100,progress*120));strokeWarning(c);
 }c.restore();return true;
}
export function drawRemnantDeath(c,f,options={}){
 if(!f.remnant)return false;c.save();const age=1-f.t/f.duration;c.globalAlpha*=1-age;c.translate(0,options.reduced?0:age*14);const ok=drawRemnant(c,{variant:'demon',id:f.enemyId,remnantVersion:1,remnantHuntVersion:f.remnantHuntVersion,remnantWhole:f.remnantWhole,remnantPartArt:f.remnantPartArt,remnantSplitPart:f.remnantSplitPart,part:f.bodyPart,x:f.x,y:f.y},0,{...options,staticPose:true});c.restore();return ok;
}

import {seededRandom} from '../game/random.js';
import {strengthenEnemy} from '../combat/balance.js';
import {promoteElite} from '../combat/elites.js';

export const REMNANT_TITLE='봉인 거상 아르카';
export const remnantActorScale=e=>e.remnantSplitPart?.8:1;
export const REMNANT_PARTS=Object.freeze(['hand','foot','eye','nose','mouth']);
export const REMNANT_NAMES={hand:'손',foot:'발',eye:'눈',nose:'코',mouth:'입',core:'완전체'};
export const remnantSeal=s=>s?.remnantHuntVersion===1?s.floors[7]?.find(r=>r.remnantSeal)?.remnantSeal:null;
export const remnantFragments=s=>remnantSeal(s)?.defeated.length??0;
export const remnantBattleActive=r=>['summoning','hunt','whole','split'].includes(r.remnantBattle?.stage);
export const REMNANT_SUMMON_TIME=.85;
export const REMNANT_SPLIT_REVEAL_TIME=1;
export const remnantAltar={x:480,y:270};
export const remnantPartCount=part=>['hand','foot','eye'].includes(part)?2:1;
export const remnantEscortTypes={hand:['royalGuard','starKnight'],foot:['royalGuard','royalGuard'],eye:['riftHunter','astralSniper'],nose:['royalGuard','chaser','riftHunter'],mouth:['royalGuard','archer','astralSniper']};
export const remnantOwnerKey=(battle,e)=>battle.version===2?String(e.id):e.part;
export const remnantOwnsAttack=(e,a)=>e.part===a.owner&&(a.ownerId===undefined||e.id===a.ownerId);
// Test the room graph with the boss room removed: no fragment may be behind its door.
export function remnantReachableRooms(rooms){
 const seen=new Set([0]),queue=[0];
 for(let i=0;i<queue.length;i++){const r=rooms[queue[i]];for(let j=0;j<rooms.length;j++)if(!seen.has(j)&&rooms[j].type!=='boss'&&Math.abs(r.x-rooms[j].x)+Math.abs(r.y-rooms[j].y)===1){seen.add(j);queue.push(j);}}
 return [...seen].filter(i=>i!==0);
}
export function remnantActor(part,id=0,stage='hunt',x=480,y=235){
 const base={hand:800,foot:950,eye:700,nose:800,mouth:850,core:4200}[part],hp=stage==='split'?Math.ceil(base*.65):base;
 return {id,type:'boss',variant:'demon',part,x,y,hp,max:hp,cd:1,tier:7,balanceVersion:1,bossHealthVersion:1,bossPowerVersion:18,remnantVersion:1,remnantHuntVersion:1};
}
export function remnantBattle(stage,version=1){return {stage,turn:0,attacks:[],flashes:[],partClocks:{},...(version===2?{version}: {})};}
export function planRemnantHunt(s,{sealed=false}={}){
 if(s.bossLayoutVersion!==1||s.remnantHuntVersion===1||s.key)return false;
 const rooms=s.floors[7],boss=rooms?.find(r=>r.type==='boss');
 // Only new, untouched layouts opt in; never replace an active or completed encounter.
 if(!boss?.demonPending||rooms.some(r=>r.seen)||boss.demon)return false;
 const reachable=remnantReachableRooms(rooms),random=seededRandom((s.seed??1)^0x72656d6e);
 const available=reachable.filter(i=>!rooms[i].rest);
 if(available.length<5)for(const i of reachable)if(!available.includes(i))available.push(i);
 if(available.length<5)return false;
 for(let i=available.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[available[i],available[j]]=[available[j],available[i]];}
 const locations=available.slice(0,5);s.remnantHuntVersion=1;
 const version=sealed?2:1;
 boss.remnantSeal={version,rooms:locations,defeated:[]};boss.obstacles=[];
 for(const [n,i] of locations.entries()){
  const r=rooms[i],part=REMNANT_PARTS[n];r.type='normal';r.remnantPart=part;r.used=false;r.obstacles=[];r.enemies=sealed?[]:[remnantActor(part)];r.nextEnemyId=r.enemies.length;r.deployed=true;
  for(const k of ['hasChest','chestUsed','rest','intro','objectPosition','chestPosition','sealEngine','supportEncounter','specialEncounter'])delete r[k];
  r.remnantBattle=remnantBattle(sealed?'sealed':'hunt',version);
 }
 return true;
}
export function activateRemnantAltar(s,r){
 if(s.key||s.floors[s.floor]?.[s.room]!==r||r.remnantBattle?.stage!=='sealed'||Math.hypot(s.player.x-remnantAltar.x,s.player.y-remnantAltar.y)>62)return false;
 r.remnantBattle.stage='summoning';r.remnantBattle.summonTime=REMNANT_SUMMON_TIME;
 return true;
}
function pairedPart(part,stage,points,firstId){
 const count=remnantPartCount(part);
 return points.slice(0,count).map(([x,y],i)=>{
  const e=remnantActor(part,firstId+i,'hunt',x,y);
  e.hp=e.max=Math.ceil(e.max*1.12*(stage==='split'?.7:1));
  if(stage==='split')e.remnantSplitPart=true;
  e.remnantPartArt=true;
  if(count===2)e.hp=e.max=i===0?Math.ceil(e.max/2):Math.floor(e.max/2);
  return e;
 });
}
export function remnantSpawnPoints(part){
 return remnantPartCount(part)===2?[[310,180],[650,180],[480,365],[760,330]]:[[480,160],[330,345],[630,345],[740,210]];
}
export function tickRemnantAltar(r,dt){
 const d=r.remnantBattle;if(d?.stage!=='summoning')return false;
 d.summonTime=Math.max(0,d.summonTime-dt);if(d.summonTime>0)return false;
 const points=remnantSpawnPoints(r.remnantPart),parts=pairedPart(r.remnantPart,'hunt',points,0);
 for(const e of parts)e.spawnGrace=.7;
 const guards=remnantEscortTypes[r.remnantPart].map((type,i)=>{
  const id=parts.length+i,[x,y]=points[id],max=type==='royalGuard'?150:125;
  const escort=strengthenEnemy({id,type,x,y,hp:max,max,tier:7,cd:1.6+i*.2,spawnGrace:.7});
  if(i===remnantEscortTypes[r.remnantPart].length-1)promoteElite(escort,type==='astralSniper'?'volley':'guardian');
  return escort;
 });
 r.enemies=[...parts,...guards];r.nextEnemyId=r.enemies.length;
 d.stage='hunt';delete d.summonTime;
 return true;
}
export function canEnterRemnantRoom(s,index){
 const r=s.floors[s.floor]?.[index];return !r?.remnantSeal||s.key||r.used||remnantFragments(s)===5;
}
export function prepareRemnantPractice(s){
 const seal=remnantSeal(s);if(!seal||s.practice?.boss!=='demon')return false;
 for(const index of seal.rooms){const r=s.floors[7][index];r.enemies=[];r.used=true;r.remnantBattle=remnantBattle('done',seal.version);}
 seal.defeated=[...REMNANT_PARTS];return true;
}
export function challengeRemnant(s,r){
 if(!r.remnantSeal||!canEnterRemnantRoom(s,s.room)||!r.demonPending||r.used||r.enemies.length)return false;
 r.demonPending=false;r.remnantBattle=remnantBattle('whole',r.remnantSeal.version);r.enemies=[remnantActor('core',0,'whole')];r.nextEnemyId=1;r.bossTotalHp=4200;s.entryGrace=1;return true;
}
function beginRemnantSplit(s,r,version,core){
 r.remnantBattle=remnantBattle('split',version);
 if(version===2){
  const positions=[[[270,180],[690,180]],[[300,350],[660,350]],[[180,260],[780,260]],[[480,125]],[[480,405]]];
  r.enemies=[];REMNANT_PARTS.forEach((part,i)=>r.enemies.push(...pairedPart(part,'split',positions[i],r.enemies.length)));
  if(core)r.remnantBattle.splitReveal={x:core.x,y:core.y,time:REMNANT_SPLIT_REVEAL_TIME};
 }else r.enemies=REMNANT_PARTS.map((part,id)=>remnantActor(part,id,'split',...[[270,180],[690,180],[480,120],[300,370],[660,370]][id]));
 r.nextEnemyId=r.enemies.length;r.bossTotalHp=r.enemies.reduce((n,e)=>n+e.max,0);s.projectiles=[];r.hazards=[];r.blasts=[];s.entryGrace=1;
}
export function prepareRemnantSplitPractice(s,r){
 if(s.practice?.boss!=='demon'||r.remnantBattle?.stage!=='whole'||r.remnantBattle.version!==2)return false;
 beginRemnantSplit(s,r,2);
 s.player.x=750;s.player.y=440;
 return true;
}
// Called after deaths are removed and before any generic boss completion/reward code.
export function advanceRemnantHunt(s,r,defeated){
 const battle=r.remnantBattle,version=battle?.version;
 if(!battle||!(version===2&&battle.stage==='hunt'?defeated.length:defeated.some(e=>e.remnantHuntVersion===1)))return null;
 battle.attacks=battle.attacks.filter(a=>r.enemies.some(e=>remnantOwnsAttack(e,a)&&e.hp>0));
 if(battle.grab&&!r.enemies.some(e=>e.id===battle.grab.ownerId&&e.part==='mouth')){
  delete battle.grab;s.player.actionStun=0;
 }
 if(r.enemies.some(e=>e.remnantHuntVersion===1&&e.hp>0))return null;
 if(battle.stage==='hunt'){
  if(r.enemies.length)return null;
  r.obstacles=r.obstacles.filter(o=>!o.remnantFootprint);
  const seal=remnantSeal(s);if(!seal.defeated.includes(r.remnantPart))seal.defeated.push(r.remnantPart);
  r.remnantBattle=remnantBattle('done',version);r.used=true;return 'remnantFragment';
 }
 if(r.remnantBattle.stage==='whole'){
  beginRemnantSplit(s,r,version,defeated.find(e=>e.part==='core'));
  return 'remnantSplit';
 }
 if(r.remnantBattle.stage==='split'){r.obstacles=r.obstacles.filter(o=>!o.remnantFootprint);r.remnantBattle=remnantBattle('done',version);return 'remnantComplete';}
 return null;
}

export function tickRemnantSplitReveal(r,dt){
 const battle=r.remnantBattle,reveal=battle?.splitReveal;
 if(reveal&&(reveal.time-=dt)<=0)delete battle.splitReveal;
}

import {kingPhase} from '../combat/upper-floors.js';
import {commanderPhase} from '../combat/commander.js';
import {remnantBattleTitle} from './remnant-hunt.js';

const mordoStages=['해골왕','봉인 균열','부활한 대악마'];
const classicKingStages=['검은 왕','타락한 왕','왕관 속 마왕'];

export function drawLateBossPhase(c,boss,room){
 let title,phaseLabel,color,thresholds=[];
 if(boss.remnantHuntVersion===1){
  const stage=room.remnantBattle?.stage;
  const fragment=stage!=='whole'&&stage!=='split';
  title=fragment?remnantBattleTitle(room):'봉인의 잔해';
  if(!fragment)phaseLabel=stage==='whole'?'1/2 · 완전체':'2/2 · 분리전';
  color='#ecc3e9';
  if(stage==='whole'&&room.remnantBattle?.coreChain?.stage==='recover'&&room.remnantBattle.coreChain.chain==='fists'&&boss.opening>0){
   phaseLabel+=' · 인장 노출 '+boss.opening.toFixed(1)+'초 · 받는 피해 +25%';
   color='#ffdea7';
  }
 }else if(boss.variant==='commander'){
  const phase=commanderPhase(boss);
  title='서리군단장 벨카르';
  phaseLabel=phase+'/2 · '+(phase===1?'빙결 연사':'강화 빙결 연사');
  color='#c5eaf5';thresholds=[.5];
  if(boss.opening>0){
   phaseLabel+=' · 재장전 '+boss.opening.toFixed(1)+'초';
   color='#c7f0c9';
  }
 }else if(boss.variant==='king'){
  const phase=kingPhase(boss),stages=boss.resurrectionVersion===1?mordoStages:classicKingStages;
  title='타락한 왕, 모르도';
  phaseLabel=phase+'/3 · '+stages[phase-1]+(boss.skeletonPortals?.length?' · 해골 군세 소환 중':'');
  color='#ead6f2';thresholds=[.3,.65];
 }else return false;

 c.save();
 c.textAlign='center';c.font='bold 11px Galmuri, monospace';c.fillStyle=color;
 c.fillText(title,480,20);
 for(const ratio of thresholds){
  const x=280+400*ratio;
  c.fillStyle=boss.hp/boss.max>ratio?color:'#596068';
  c.fillRect(x-1,25,2,11);
 }
 if(phaseLabel){
  c.font='11px Galmuri, monospace';
  const width=Math.ceil(c.measureText(phaseLabel).width)+16;
  c.fillStyle='#10141cda';c.fillRect(480-width/2,36,width,15);
  c.fillStyle=color;c.fillText(phaseLabel,480,47);
 }
 c.restore();
 return true;
}

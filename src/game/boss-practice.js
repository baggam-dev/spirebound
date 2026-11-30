import {prepareRemnantPractice,prepareRemnantSplitPractice} from '../world/remnant-hunt.js';
import {newRun,currentRoom} from './engine.js';
import {skills,applySkill,skillOfferWeight} from '../progression/progression.js';
import {mainSkills,allowedSkill} from '../progression/skill-tree.js';
import {evolutions,pendingEvolution,chooseEvolution} from '../progression/evolutions.js';
import {relics,grantRelic,weightedRelic} from '../progression/relics.js';
import {essences,collectEssences} from '../progression/essences.js';
import {seededRandom} from './random.js';
import {challengeKing} from '../combat/upper-floors.js';
import {challengeCommander} from '../combat/commander.js';
import {challengeDemon} from '../combat/demon.js';
export const practiceBosses=[{id:'warden',floor:1,name:'2층 수호자'},{id:'prism',floor:3,name:'4층 프리즘'},{id:'slime',floor:5,name:'6층 슬라임 군체'},{id:'gate',floor:6,name:'왕 문지기 · 칼드와 베라'},{id:'demon',floor:7,name:'8층 봉인의 잔해'},{id:'king',floor:9,name:'10층 해골왕 모르도'}];
const hiddenPracticeBoss={id:'commander',floor:8,name:'9층 서리군단장 벨카르'};
const hiddenFinalBoss={id:'king',floor:9,name:'10층 해골왕 모르도'};
export const remnantPracticePhases={whole:'완전체부터 · 격파 후 8체 분리전',split:'분리전만 · 여덟 부위 상대'};
const practicePresets={
 random:{name:'무작위'},
 ranged:{name:'관통 사격',skills:['pierce','pierce','split','split','split','repeat','haste'],evolutions:{split:'focus'}},
 iaido:{name:'일섬 돌진',skills:['rollMastery','rollMastery','rollMastery','aura','power','power','haste'],evolutions:{rollMastery:'slash'}},
 summon:{name:'요정 지원',skills:['sunFairy','snowFairy','stormFairy','fairyKing','haste','haste','power'],evolutions:{ultimate:'turret'}}
};
export function practicePresetMarkup(preset){
 return '<label class="practice-phase">빌드 유형<select id="practicePreset">'+Object.entries(practicePresets).map(([id,build])=>'<option value="'+id+'"'+(id===preset?' selected':'')+'>'+build.name+'</option>').join('')+'</select></label>';
}
export function remnantPracticePhaseMarkup(phase){
 return '<label class="practice-phase">시작 구간<select id="practicePhase">'+Object.entries(remnantPracticePhases).map(([id,label])=>'<option value="'+id+'"'+(id===phase?' selected':'')+'>'+label+'</option>').join('')+'</select></label>';
}
export function createPractice(bossId,main,seed=Math.floor(Math.random()*4294967296),phase,preset){
 const boss=practiceBosses.find(b=>b.id===bossId)||(bossId==='commander'?hiddenPracticeBoss:bossId==='demon'?hiddenFinalBoss:null);if(!boss||!mainSkills.includes(main))throw Error('잘못된 테스트 설정');
 const presetId=preset??'random';
 if(!Object.hasOwn(practicePresets,presetId))throw Error('잘못된 빌드 유형');
 const build=practicePresets[presetId];
 const updated=bossId==='demon'&&Object.hasOwn(remnantPracticePhases,phase);
 const s=newRun(seed,{campaign:['commander','king'].includes(bossId)?'expanded':'classic',bossLayoutVersion:1,sealedRemnant:updated}),p=s.player,random=seededRandom(seed^0x46a513);delete s.ranking;s.practice={boss:bossId,main,seed,...(updated?{phase}:{})};s.floor=boss.floor;s.room=s.floors[s.floor].findIndex(r=>bossId==='gate'?r.gate:r.type==='boss');
 const r=currentRoom(s);p.x=480;p.y=430;p.level=10;for(let i=0;i<3;i++)applySkill(p,main);
 if(preset!==undefined)s.practice.preset=presetId;
 if(build.skills){
  for(const id of build.skills){
   applySkill(p,id);
   if(id==='rollMastery'&&p.rollMastery===1)chooseEvolution(p,id,build.evolutions[id]);
  }
 }else for(let i=0;i<7;i++){const pool=skills.filter(k=>k.tree==='support'&&allowedSkill(p,k.id)&&(p[k.id]||0)<k.max).map(k=>({...k,weight:skillOfferWeight(p,k)}));let roll=random()*pool.reduce((n,k)=>n+k.weight,0),chosen=pool.at(-1);for(const k of pool){roll-=k.weight;if(roll<0){chosen=k;break;}}applySkill(p,chosen.id);}
 if(boss.floor>=3)p.utility='guardian';if(boss.floor>=5)p.ultimate=1;
 let key;while((key=pendingEvolution(p)))chooseEvolution(p,key,build.evolutions?.[key]??evolutions[key][build.skills?0:Math.floor(random()*evolutions[key].length)].id);
 // Gear uses a separate stream so changing builds at the same seed preserves the comparison.
 // Consume the legacy stream as before for API callers that omit the preset.
 const rewardRandom=preset===undefined?random:seededRandom(seed^0x293c84);
 const pool=relics.filter(r=>!["sunFairy","snowFairy","stormFairy"].includes(r.id)),count=3+Math.floor(rewardRandom()*3);for(let i=0;i<count;i++){const relic=weightedRelic(pool,rewardRandom);grantRelic(p,relic.id);pool.splice(pool.indexOf(relic),1);}
 const essenceCount=3+Math.floor(rewardRandom()*3);r.essences=Array.from({length:essenceCount},()=>({id:essences[Math.floor(rewardRandom()*essences.length)].id,x:p.x,y:p.y}));collectEssences(s,{...r,obstacles:[]});r.essences=[];p.hp=p.max;p.potions=3;p.food=0;s.pendingLevels=0;s.levelQueue=[];s.tutorialComplete=true;r.seen=true;
 if(bossId==='king')challengeKing(s);if(bossId==='commander')challengeCommander(s);if(bossId==='demon'){prepareRemnantPractice(s);challengeDemon(s);if(phase==='split')prepareRemnantSplitPractice(s,r);}s.entryGrace=1;return s;
}
export function practiceCleared(s){return !!s.practice&&!currentRoom(s).enemies.some(e=>e.hp>0&&!e.summoned);}

import {assetFiles} from './asset-manifest.js';
import {conservatoryPlateFiles} from './conservatory-room-plates.js';
import {activateAssetFiles} from './asset-requests.js';
const common=['hero-sprite','grunt-sprite','companion-roll-art','skill-icons','relic-icons','xp-shards','spectral-blade','crossbow-art'];
const early=['enemy-melee-art','chaser-walk','chaser-slash','archer-walk','charger-walk','scatter-walk','ricochet-walk','laser-walk','brute-walk'];
const warden=['warden-sprite','warden-motion','warden-walk','warden-recover','warden-presentation-art'];
const upper=['astral-sniper-sprite','gravity-mage-sprite','star-knight-sprite','star-bearer-sprite','royal-guard-sprite','pulse-turret-sprite','rift-hunter-sprite','shadow-aura'];
const infernal=['demon-captain-sprite','demon-archer-sprite','demon-soldier-sprite','demon-bat-sprite','spike-nest-sprite','ambusher-sprite','ringcaster-sprite','strafer-sprite'];
const halls=[null,'guard-hall-atlas-v1.png','archive-atlas-v1.png','prism-hall-atlas-v1.png','infested-hall-atlas-v1.png','infested-hall-atlas-v1.png','royal-hall-atlas-v1.png','royal-hall-atlas-v1.png','infernal-hall-atlas-v1.png','infernal-hall-atlas-v1.png'];
export function floorAssetOptions(run,allRooms=true){
 const rooms=allRooms?run.floors[run.floor]:[run.floors[run.floor][run.room]];
 const shadow=run.key&&run.floor===0&&(run.finalEscapeVersion===2||rooms.some(r=>r.finalEscape?.shadowVersion===1))?['warden','prism','slime','commander','king','flower','astralSniper','gravityMage','starKnight','starBearer','royalGuard','pulseTurret','riftHunter']:[];
 return {returning:!!run.key,enemies:[...shadow,...new Set(rooms.flatMap(r=>r.enemies||[]).map(e=>e.type==='boss'?e.variant||'warden':e.gateTitle?(e.type==='starKnight'?'kald':'vera'):e.type))]};
}
function actorPlan(key){
 if(key==='brute')return {modules:[],feedback:['named-brute']};
 if(key==='warden')return {modules:warden,feedback:[]};
 if(key==='king')return {modules:['mordo-phase1-sprite','mordo-phase2-sprite','mordo-phase3-sprite','resurrected-king','mordo-presentation-art','skeleton-art','shadow-aura'],feedback:['bosses']};
 if(key==='commander')return {modules:['commander-phase1-sprite','commander-phase2-sprite','velkar-presentation-art','shadow-aura'],feedback:['bosses']};
 if(key==='demon')return {modules:['demon-sprite','remnant-sprite','demon-core-sprite','demon-presentation-art','shadow-aura',...infernal],feedback:['demons']};
 if(key==='prism')return {modules:['prism-sprite','prism-presentation-art'],feedback:[]};
 const plan=portraitAssetPlan(key);
 if(['astralSniper','gravityMage','starKnight','starBearer','royalGuard','riftHunter'].includes(key))plan.feedback.push('upper');
 if(['ambusher','ringcaster','strafer','demonSoldier','demonArcher','demonCaptain'].includes(key))plan.feedback.push('demons');
 return plan;
}
export function floorAssetPlan(floor,{returning=false,enemies=[]}={}){
 if(!Number.isInteger(floor)||floor<0||floor>9)throw Error('Invalid asset floor');
 // The first-floor brute uses mandatory feedback walking; its legacy walk sheet is redundant.
 const modules=[...common,...early.filter(name=>floor!==0||name!=='brute-walk')],feedback=['named-brute'];
 if(floor>=2&&floor<=7)modules.push('support-sprites');
 if(floor===1)modules.push(...warden,'warden-room-art');
 if(floor===6)modules.push('vera-sprite');
 if(floor>=3)modules.push('flower-sprite','prism-sprite','slime-sprite','prism-presentation-art');
 if(floor>=6){modules.push(...upper);feedback.push('upper');}
 if(floor===7||floor===9){modules.push('skeleton-art','mordo-phase1-sprite','mordo-phase2-sprite','mordo-phase3-sprite','resurrected-king','mordo-presentation-art');feedback.push('bosses');}
 if(floor>=8){modules.push('commander-phase1-sprite','commander-phase2-sprite','velkar-presentation-art',...infernal);feedback.push('demons','bosses');}
 if(floor===7||floor===9)modules.push('demon-sprite','remnant-sprite','demon-core-sprite','demon-presentation-art');
 if(returning&&floor>=1&&floor<=7)modules.push('pursuer-sprite');
 if(returning){modules.push('shadow-aura','ambusher-sprite','ringcaster-sprite','strafer-sprite');feedback.push('demons');}
 // The final escape can create these actors after entry. Rare expeditions and
 // chest bosses are taken from the real floor/room roster rather than floor number.
 if(returning&&floor===0)modules.push('demon-bat-sprite','demon-soldier-sprite','demon-archer-sprite','demon-captain-sprite');
 for(const key of enemies){const extra=actorPlan(key);modules.push(...extra.modules);feedback.push(...extra.feedback);}
 return {modules:[...new Set(modules)],feedback:[...new Set(feedback)],extra:['environment-hall-atlas-v1.png','environment-stone-reference-v1.png',halls[floor],...(floor===4?['conservatory-architecture-v1.png','conservatory-decor-v1.png',...conservatoryPlateFiles,'poison-nest-props-v1.png']:[]),...(floor===9?['royal-reliquary-v1.png']:[]),...(floor>=6?['high-hall-atlas-v2.png']:[])].filter(Boolean)};
}
export function portraitAssetPlan(key){
 if(['ossuarySummoner','choirCantor','ossuaryMinion'].includes(key))return {modules:['support-sprites'],feedback:[],extra:[]};
 if(['skeletonWarrior','skeletonArcher'].includes(key))return {modules:['skeleton-art'],feedback:[],extra:[]};
 if(key==='pursuer')return {modules:['pursuer-sprite'],feedback:[],extra:[]};
 if(key==='roamingElite')key='chaser';
 if(key==='warden')return {modules:warden,feedback:[],extra:[]};
 if(key==='vera')return {modules:['vera-sprite'],feedback:[],extra:[]};
 if(key==='brute')return {modules:[],feedback:['named-brute'],extra:['brute-redesign-v1.png']};
 if(key==='kald')return {modules:[],feedback:['named-brute'],extra:[]};
 if(key==='king')return {modules:['mordo-phase3-sprite','resurrected-king','shadow-aura'],feedback:['bosses'],extra:[]};
 if(key==='commander')return {modules:['commander-phase1-sprite','shadow-aura'],feedback:['bosses'],extra:[]};
 if(key==='demon')return {modules:['demon-sprite','remnant-sprite','demon-core-sprite','demon-presentation-art','shadow-aura'],feedback:[],extra:[]};
 const module=({'astralSniper':'astral-sniper-sprite',gravityMage:'gravity-mage-sprite',starKnight:'star-knight-sprite',starBearer:'star-bearer-sprite',royalGuard:'royal-guard-sprite',pulseTurret:'pulse-turret-sprite',riftHunter:'rift-hunter-sprite',minislime:'slime-sprite',demonSoldier:'demon-soldier-sprite',demonArcher:'demon-archer-sprite',demonCaptain:'demon-captain-sprite',demonBat:'demon-bat-sprite',spikeNest:'spike-nest-sprite'})[key]||(['flower','prism','slime','ambusher','ringcaster','strafer'].includes(key)?key+'-sprite':'grunt-sprite');
 return {modules:[module,...(key==='riftHunter'?['shadow-aura']:[])],feedback:[],extra:[]};
}
export function assetPlanFiles(plan){
 return [...new Set([...plan.modules.flatMap(name=>{if(!assetFiles[name])throw Error('Unknown asset module '+name);return assetFiles[name];}),...plan.feedback.map(name=>'feedback-'+name+'-v1.png'),...(plan.extra||[])])];
}
export const activateAssetPlan=plan=>activateAssetFiles(assetPlanFiles(plan));

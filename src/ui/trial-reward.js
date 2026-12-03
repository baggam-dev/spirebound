import {lootInfo} from '../progression/loot.js';
import {skills} from '../progression/progression.js';
import {relicInfo} from '../progression/relics.js';
import {skillIconMarkup} from '../rendering/skill-icons.js';
import {relicIconMarkup} from '../rendering/relic-icons.js';
import {relicPreviewMarkup} from './relic-preview.js';

const supplies={
 heal:['heart','회복',p=>[p.hp,Math.min(p.max,p.hp+1),' 하트']],
 potion:['potion','소모품',p=>[p.potions,p.potions+1,'개']],
 speed:['boots','이동속도 보너스',p=>[Math.round((p.bonusMove||0)*100),Math.round((p.bonusMove||0)*100)+2,'%']],
 attackSpeed:['haste','공격속도 보너스',p=>[Math.round((p.bonusAttack||0)*100),Math.round((p.bonusAttack||0)*100)+2,'%']],
 attack3:['power','공격력',p=>[p.damage,p.damage+3,'']],
 attack6:['power','공격력',p=>[p.damage,p.damage+6,'']],
};
const change=([before,after,unit])=>before+unit+' → '+after+unit;

export function trialRewardMarkup(player,offers,selected=-1,{poisonNest=false,crossbowGallery=false}={}){
 const cards=offers.map((item,index)=>{
  const relic=relicInfo(item.relic),skill=skills.find(k=>k.id===item.skill),supply=supplies[item.id];
  const name=relic?.name||skill?.name||lootInfo(item.id)?.name||'보상';
  const tag=relic?'유물':skill?'기술 강화':supply?.[1]||'보상';
  const icon=relic?relicIconMarkup(relic.id):skillIconMarkup(skill?.id||supply?.[0]||'power');
  const description=relic?.description||skill?.description;
  const delta=relic?relicPreviewMarkup(player,relic.id):skill?'Lv. '+change([player[skill.id]||0,(player[skill.id]||0)+1,'']):supply?change(supply[2](player)):'';
  return `<article class="trial-offer"><button id="reward${index}" type="button" aria-pressed="${selected===index}" aria-describedby="trialDetail${index}"><span class="trial-offer-icon">${icon}</span><small>${tag}</small><b>${name}</b></button><div class="trial-offer-detail" id="trialDetail${index}" tabindex="0" role="region" aria-label="${name} 효과">${description?'<div>'+description+'</div>':''}<div class="trial-delta">${delta}</div></div></article>`;
 }).join('');
 return `<section class="trial-rewards"><header><h2>${crossbowGallery?'석궁 회랑 보상':poisonNest?'독 둥지 보상':'시련의 보상'}</h2><p>${(poisonNest||crossbowGallery)?'보상함에서 하나를 고르세요.':'기록관이 건넨 보상 중 하나를 고르세요.'}</p></header><div class="trial-offers">${cards}</div><footer><button id="laterReward" type="button">나중에 받기</button><button id="claimTrialReward" type="button" ${selected<0?'disabled':''}>이 보상 받기</button></footer></section>`;
}

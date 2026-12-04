import {relicLoreMarkup} from './story-lore.js';
import {ownedRelics,canGrantRelic,relicInfo,relicGrade,relicGradeName} from '../progression/relics.js';
import {relicIconMarkup} from '../rendering/relic-icons.js';
import {relicPreviewMarkup} from './relic-preview.js';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const relicStateText=(s,id)=>id==='resolveEmblem'?'불굴 '+(s.player.resolveStacks||0)+'/5 · 치명타 확률 +'+((s.player.resolveStacks||0)*2)+'%p':id==='hunterSeal'?((s.critical?.hunterNextAt||0)>s.elapsed?'인장 재사용 '+(s.critical.hunterNextAt-s.elapsed).toFixed(1)+'초':'인장 준비'):id==='crackedCrown'&&s.player.max<2&&!ownedRelics(s.player).includes(id)?'최대 체력 2 이상 필요':id==='phoenixReliquary'?(s.phoenixSpent?'소모됨 · 이번 원정에서 이미 부활했습니다.':'부활 준비 · 원정당 1회') : '';
export function ownedRelicMarkup(s){const ids=ownedRelics(s.player);return '<div class="owned-relics">'+(ids.map(id=>'<article class="relic-owned '+relicGrade(id)+'">'+relicIconMarkup(id)+'<div><b>'+esc(relicInfo(id).name)+'</b><small>'+relicGradeName(id)+'</small><p>'+esc(relicInfo(id).description)+'</p><em>'+relicStateText(s,id)+'</em>'+relicLoreMarkup(s,id)+'</div></article>').join('')||'<p>보유 유물이 없습니다.</p>')+'</div>';}
export function relicSelectionMarkup(s,r){const ids=ownedRelics(s.player);return '<section class="relic-draft"><header><small>RELIC COLLECTION</small><h2>'+ (r.openingReliquary?'선봉대 유물함':'수호자의 유물함') +'</h2><p>하나를 선택하세요 · 획득한 유물은 누적 적용</p><details><summary>보유 유물 '+ids.length+'</summary>'+ownedRelicMarkup(s)+'</details></header><div class="relic-cards">'+(r.relicOffers||[]).map((id,i)=>{
 const available=canGrantRelic(s.player,id),name=esc(relicInfo(id).name);
 // The scroll region is a sibling of the selection button: scrolling can never claim a relic.
 return '<article class="relic-card '+relicGrade(id)+(available?'':' unavailable')+'"><small class="relic-order" aria-hidden="true">'+(i+1)+'</small><button type="button" id="relic'+i+'" class="relic-select" aria-label="'+name+' 획득" aria-describedby="relicDescription'+i+'" '+(available?'':'disabled aria-disabled="true"')+'>'+relicIconMarkup(id)+'<small class="relic-grade">'+relicGradeName(id)+'</small><b>'+name+'</b></button><div id="relicDescription'+i+'" class="relic-description" tabindex="0" role="region" aria-label="'+name+' 효과와 수치"><span>'+esc(relicInfo(id).description)+'</span>'+relicPreviewMarkup(s.player,id)+'<em>'+relicStateText(s,id)+'</em></div></article>';
 }).join('')+(!r.relicOffers?.length?'<p>새로 획득할 수 있는 유물이 없습니다.</p>':'')+'</div><footer><small>아이콘·이름을 눌러 획득 · 긴 설명은 카드 안에서 스크롤</small><button id="skipRelic">유물함 지나가기</button><small>이번 유물함 보상을 받지 않고 진행합니다.</small></footer></section>';}
// Transient UI only: no saved unlock/collection state or extra confirmation step.
export function createRelicBanner(node){let active=null;return {
 show(s,room,id){active={run:s,room,id,start:s.elapsed};node.innerHTML=relicIconMarkup(id)+'<span><b>유물 획득 · '+esc(relicInfo(id).name)+'</b><small>'+esc(relicInfo(id).description)+'</small></span>';},
 clear(){active=null;node.hidden=true;},
 update(s,room,paused,reduced){node.classList.toggle('reduced',reduced);const age=active?s?.elapsed-active.start:Infinity;node.hidden=!active||active.run!==s||active.room!==room||age<0||age>=1.4||paused;if(active&&(active.run!==s||active.room!==room||age>=1.4))active=null;}
 };}

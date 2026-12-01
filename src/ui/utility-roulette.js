import {utilitySkills} from '../combat/utility.js';
import {utilityCooldown} from '../progression/relics.js';
import {skillIconMarkup} from '../rendering/skill-icons.js';

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const positions=['왼쪽','가운데','오른쪽'];

export function utilityRouletteMarkup(s,{reduced=false}={}){
 const q=s.utilityDraft,revealed=q.status==='revealed';
 const winner=utilitySkills.find(k=>k.id===q.winner),chosen=q.offers.indexOf(q.winner);
 const sparks='<span class="utility-prize-fx" aria-hidden="true">'+Array.from({length:18},(_,n)=>'<i style="--angle:'+(n*20)+'deg;--reach:'+(26+n%4*11)+'px;--delay:'+(n%5*18)+'ms"></i>').join('')+'</span>';
 const deck=positions.map((position,i)=>{
  if(revealed&&i===chosen)return '<div data-utility-card="'+i+'" class="utility-candidate utility-seal is-winner">'+sparks+skillIconMarkup(winner.id)+'<strong>'+esc(winner.name)+'</strong></div>';
  const cover='<span class="utility-seal-mark" aria-hidden="true"></span>';
  return revealed?'<div data-utility-card="'+i+'" class="utility-seal is-unopened" aria-hidden="true">'+cover+'</div>':
   '<button data-utility-card="'+i+'" type="button" class="utility-seal" id="utilityDraw'+(i===0?'Start':i)+'" aria-label="'+position+' 봉인 카드 뒤집기">'+cover+'</button>';
 }).join('');
 const candidates=utilitySkills.filter(k=>q.offers.includes(k.id)).map(k=>{
  const cooldown=Number(utilityCooldown(s.player,k.id).toFixed(2));
  const description=k.description.replace(/\s*·\s*재사용 \d+초/,'');
  return '<div class="utility-option">'+skillIconMarkup(k.id)+'<div><strong>'+esc(k.name)+'</strong>'+
   '<p class="utility-description" tabindex="0" aria-label="'+esc(k.name)+' 효과">'+esc(description)+'</p><small>재사용 '+cooldown+'초</small></div></div>';
 }).join('');
 return '<section class="utility-roulette'+(reduced?' reduced':'')+(revealed?' is-revealed':'')+'">'+
  '<div class="utility-heading"><small>시련의 기록관</small><h2>운명의 봉인</h2></div>'+
  '<div class="utility-body"><div class="utility-deck" aria-label="봉인된 카드 세 장">'+deck+'</div>'+
  '<div class="utility-options" aria-label="획득 가능한 액티브">'+candidates+'</div></div>'+
  '<div class="utility-actions"><p id="utilityDrawStatus" role="status" aria-live="polite">'+
  (revealed?'획득 · '+esc(winner.name):'봉인 카드 한 장을 뒤집으세요.')+'</p>'+
  (revealed?'<button id="utilityDrawClaim" class="primary">획득하고 계속</button>':
   '<button id="utilityDrawSkip" hidden disabled>연출 건너뛰기</button>')+'</div></section>';
}

export function createUtilityRoulette(host,{draft,reduced=false,onFinish}){
 let elapsed=0,spinning=false,finished=false;
 const duration=reduced?.28:.74,cards=[...host.querySelectorAll('[data-utility-card]')];
 const skip=host.querySelector('#utilityDrawSkip');
 const finish=()=>{
  if(finished||!spinning||elapsed<.15||!host.isConnected)return false;
  finished=true;spinning=false;onFinish();return true;
 };
 return {
  get spinning(){return spinning;},
  start(){
   if(spinning||finished||!host.isConnected)return false;
   spinning=true;host.classList.add('is-spinning');
   cards.forEach((card,i)=>{
    card.disabled=true;
    card.classList.toggle('is-turning',i===draft.offers.indexOf(draft.winner));
   });
   skip.hidden=false;
   host.querySelector('#utilityDrawStatus').textContent='봉인이 풀립니다…';return true;
  },
  tick(dt){
   if(!spinning||!host.isConnected)return;
   if(Number.isFinite(dt)&&dt>0)elapsed=Math.min(duration,elapsed+Math.min(dt,.1));
   if(elapsed>=.15&&skip.disabled){skip.disabled=false;skip.focus();}
   if(elapsed>=duration)finish();
  },
  skip:finish
 };
}

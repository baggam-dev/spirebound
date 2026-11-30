import {remnantParts,remnantPartName} from './remnant-labels.js';
import {storyTracesMarkup,enemyLoreMarkup} from './story-lore.js';
import {storyGuideMarkup,storyGoalText,returnResultText,returnEpilogueMarkup} from './story-copy.js';
import {ARROW_RAIN_DAMAGE} from '../combat/combat-tuning.js';
import {growthRecordMarkup} from '../progression/growth-records.js';
import {enemyGuide,enemyTip,hitEnemyKey} from '../world/expedition.js';
import {relics,relicInfo,relicSummary} from '../progression/relics.js';
import {eliteNames} from '../combat/elites.js';
import {evolutionSummary} from '../progression/evolutions.js';
import {safeHistory,RELEASE} from '../persistence/storage.js';
import {timeString} from '../game/engine.js';
import {finalEscapeDuration,finalEscapeRequired} from '../world/final-escape.js';
import {remnantSeal} from '../world/remnant-hunt.js';
import {SHADOW_WAVE_TIMES} from '../world/shadow-escape.js';
import {buildEntries} from './build-window.js';
export function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);}
export function historyMarkup(storage){
 const rows=safeHistory(storage).reverse();
 return `<small>LOCAL RECORDS</small><h2>나의 도전 기록</h2><p>이 브라우저에 저장된 최근 30회 · 온라인 순위가 아닙니다.</p>${rows.length?`<div class="history-list">${rows.map(r=>`<article><b>${r.won?'탈출 성공':'도전 종료'} · ${timeString(r.time)}</b><span>${r.floor}층 · LV ${r.level} · 열쇠 ${r.key?'획득':'미획득'}</span><small>${escapeHtml(r.date?.slice(0,10)||'날짜 없음')} · ${escapeHtml(r.release||'이전 버전')}</small>${r.ranking&&Number.isSafeInteger(r.ranking.total)?'<small>탈출 점수 · '+r.ranking.total.toLocaleString('ko-KR')+'점 (로컬)</small>':''}<small>분기 · ${evolutionSummary({evolutions:r.evolutions})}</small><small>유물 · ${relicSummary(r)}${r.lastHit?' / 마지막 피격 · '+escapeHtml(r.lastHit.source):''}</small></article>`).join('')}</div>`:'<p>아직 기록이 없습니다.</p>'}<p>진행 도전·개인 기록·등록 대기를 이 브라우저에 보관합니다. 온라인 순위는 서버에 남으며, 브라우저 백업에 로그인 쿠키는 포함되지 않습니다.</p><button id="dataBackup">기록 백업·가져오기</button><button id="closeInfo">돌아가기</button>`;
}
export function helpMarkup(run=null){return `<small>FIELD GUIDE</small><h2>탑 탐험 안내</h2><div class="guide">${storyGuideMarkup(run)}<p><b>경험치 수집</b> 적을 처치하면 1·3·9XP 보석 파편이 바닥에 남습니다. 가까이 다가가 흡수하면 경험치를 얻습니다. 수집 자석은 경험치·정수 획득 반경을 함께 넓힙니다. 남은 파편은 방에 보존되며 방을 나갈 때 자동 회수되지 않습니다.</p><p><b>목표</b> ${storyGoalText(run)} 등반 중에는 방의 적을 전멸해야 출구가 열리고, 하강 시 미방문 방은 전멸해야 출구가 열립니다. 방문한 방의 30%는 열쇠수호자를 처치해야 열리며, 내려가는 계단은 방 전멸 후 봉인이 해제됩니다.</p><p><b>봉인 기관</b> 3~8층 일부 일반 방의 석재·황동 석궁입니다. 주황 사격선 1.2초 예고 후 고정 방향으로 발사합니다. 벽 뒤로 피하거나 봉인핵 42px 이내에서 1.2초 멈추면 영구 해제하고 18XP 파편을 한 번 얻습니다. 이동·구르기·피격은 해제 진행을 취소합니다. 적 전멸 후에는 사격을 멈추며, 해제 상태는 하강에도 유지됩니다.</p><p><b>조작</b> WASD·방향키 또는 왼쪽 조이스틱으로 이동하고, 방 가장자리의 문으로 이동하면 방을 옮깁니다. 첫 전투에서 경험치가 떨어지면 가까이 가서 주워 첫 주력 사격을 해금하세요. 상자·샘물·계단은 가까이서 E 또는 상호작용 버튼을 누릅니다. 공격은 가장 가까운 보이는 적을 자동 조준합니다. Q 물약 · Space 구르기 · F 궁극기 · G 유틸 · I 가방 · Esc 일시정지. 모바일은 화면 버튼을 사용합니다.</p><p><b>성장</b> 첫 기술에서 화염·서리·독·번개·정밀 사격 중 무작위 3종을 제안받아 메인 하나를 고릅니다. 메인과 보조는 재추첨 1회를 공유합니다. 이후 선택한 메인과 전용 보조·공용 보조를 조합하며, 유효한 후보가 남아 있으면 레벨업에 메인/전용 보조 후보가 하나 포함됩니다. 베르가스는 유니크 보조이며 처음에는 희귀하지만 배운 뒤에는 강화 후보가 일반 보조 수준으로 등장합니다. 갈래는 희귀, 연속탄은 유니크, 유도는 1.5초마다 일반 공격력 100%의 별도 무속성 화살을 발사하는 유니크입니다. 서리는 1/2/3레벨에서 4/3/2회 적중 시 빙결합니다. 중첩·빙결 상태 사망은 파편을 방출하며 3레벨 빙결 사망은 12갈래입니다.</p><p><b>치명타</b> 평타와 스킬은 기본 5% 확률로 150% 피해를 줍니다. 예리한 감각·치명 숙련은 확률과 배율을, 균열 표식·회피의 집중은 조건부 운용을 강화합니다. 결정의 순간은 확률을 지불하고 배율을 높이며, 왕의 선고는 새 치명타 8회를 모아 다음 궁극기 피해를 25% 강화합니다. 강화 궁극기와 지속 틱·파생 피해는 선고를 충전하지 않습니다. 현재 유효 확률·배율은 전투 HUD의 치명 항목에서 확인합니다. 치명!은 금빛 접점으로, 정밀 사격의 약점과 동시에 발동하면 약점 치명! 한 줄로 표시합니다. 지속 피해는 적용 시 판정을 유지하며 매 틱 문구·효과음을 반복하지 않습니다.</p><p><b>생존</b> 몬스터 접촉은 1하트 피해이며 피격 후 0.65초 무적입니다. 돌진·내려찍기는 별도 공격 피해입니다. Q 물약 1하트 · 재사용 3초 · Space 구르기 기본 4초. 5레벨+첫 보스 처치 후 액티브 6종 중 후보 3개를 추첨하고, 그중 1개를 무작위로 획득합니다. G 또는 유틸 버튼으로 사용하며 재접속·연출 스킵으로 결과가 바뀌지 않습니다. 구르기는 이동 방향, 멈춰 있으면 마지막 이동 방향으로 나갑니다. 장애물을 넘어가지는 못하며, 이동이 완전히 막히면 재사용 시간을 소비하지 않습니다.</p><p><b>성장</b> 궁극기는 8레벨+둘째 보스 처치 후 무료로 해금됩니다. 별도 선택창에서 화살비 또는 자동 저격 석궁을 고릅니다. 조합은 자동으로 활성화됩니다. 상자는 무작위 보상 또는 함정을 즉시 지급합니다. 주요 기술 3레벨에서 전투 분기를 선택하고 속사 숙련과 관통은 분기가 없습니다. 회피의 극의는 습득 즉시 3분기 중 하나를 고릅니다. 요정 셋을 모으면 다음 성장에 요정왕이 확정 후보로 나타납니다.하고, 화살비는 반경 280에서 평타 ${ARROW_RAIN_DAMAGE*100}%씩 6회 타격, 석궁은 재사용 20초·유지 14초이며 최대 2대이며 0.6초마다 설치 시 공격력과 발사체 특성을 계승해 사격합니다(요정·오라 제외). 3층 고대인의 신전은 정예 전투 후 두 주술 중 하나를 반드시 선택해야 합니다. 축복 10종·저주 5종 중 두 후보가 나오며 저주 둘이 나올 수도 있습니다.</p><p><b>보스 유물</b> 모든 보스 처치 후 최대 3개 중 하나를 골라 누적 소유합니다. 출현 유물은 총 ${relics.filter(r=>!['sunFairy','snowFairy','stormFairy'].includes(r.id)).length}종입니다. 금 간 왕관은 최대 체력을 지불하는 대신 치명타를 강화합니다. 레어 ${relics.filter(r=>r.grade==='rare').length}종과 유니크 ${relics.filter(r=>r.grade==='unique'&&!['sunFairy','snowFairy','stormFairy'].includes(r.id)).length}종은 낮은 상대 가중치로 등장합니다. 시련에서도 드물게 획득합니다. 정수는 사망 위치에 나타나고 가까이 가면 획득합니다. 하강 중에는 드랍 확률이 두 배입니다.</p><p><b>원정 기록</b> 가방·일시정지·종료 화면에서 목격한 적, 최근 피격 10건과 층별 기록을 볼 수 있습니다. 이번 버전에서 시작한 도전은 종료 후 같은 지도에서 재도전할 수 있습니다.</p><p><b>체력</b> 좌측 하단 도트 하트는 현재/최대 체력입니다. 빈 마름모 표시는 제거했습니다. 방패 아이콘 옆에 장비·구저장 계승 수호의 준비 또는 충전 시간이 표시됩니다. 망령검: 베르가스는 적이 다가오면 자동으로 베고 돌아오며, 3레벨에 단죄 또는 검무를 선택합니다. 음식은 안전한 방의 가방에서 예약하고 재개할 때 회복합니다.</p><p><b>상층 편성</b> 7층에는 저격·인력·호위 등 6종 편성, 8층에는 근위대·균열 습격 등을 더한 9종 편성이 등장합니다. 지원몹은 방당 최대 1체입니다. 두 문지기 중 한 체를 쓰러뜨리면 남은 문지기가 격노합니다. 왕·군단장·대악마 앞의 점선 영역에 다가가면 전투가 시작됩니다. 열쇠 획득 안내는 자동으로 끝나며 건너뛸 수도 있습니다.</p><p><b>상층 전투</b> 돌진은 표시된 폭을 따라 이동하고, 고리 탄막의 초록 틈은 안전 방향입니다. !! 2♥ 표시는 강공격입니다. 설정에서 효과음을 끄거나 크기를 조절할 수 있으며, 위험 표시는 계속 보입니다. 왕의 체력 65%·30%에서 단계가 전환되고, 심판 마지막 내려찍기 후에는 긴 빈틈이 생깁니다. 성운 기사의 방패는 전방 직격을 줄이며 후방·장판·지속 피해로 공략할 수 있습니다. 별 운반체의 금빛 연결선은 공격 가속 대상을 표시합니다.</p><p><b>독 공격</b> 붉은 색 면과 느낌표는 착탄 예고, 보라 영역은 몬스터 독 장판, 초록은 플레이어 독입니다. 꽃봉우리 장판은 2초 유지됩니다. 겹친 독은 중복 피해를 주지 않지만 머무르면 1초 간격으로 피해를 받습니다.</p><p><b>특수 조우</b> 2~8층 일반 방에는 층당 최대 한 번 유랑 유물사냥꾼이 등장할 수 있습니다. 방 입장 전에 정해지고 기존 적 한 자리를 대체합니다. 54XP와 정수 1개를 남기며 드물게 유물도 줍니다. 같은 조우는 다시 입장하거나 이어하기를 해도 보상을 반복하지 않습니다.</p><p><b>정예와 계약</b> 금빛 정예는 폭발·주변 피해 경감·추가 사격 중 한 특성을 가지며, 정예 처치 물약은 방당 최대 1개입니다. 보스가 소환한 정예는 보상을 주지 않습니다. ? 제단은 하트·물약 거래 또는 선택형 시련이며 대가를 확인하고 지나갈 수도 있습니다.</p><p><b>전투 HUD</b> 유물 아래 정수는 종류별 획득 개수와 누적 효과를 표시합니다. 좌측 상단 유물은 소형 아이콘으로 표시합니다. 마우스를 올리면 효과를 확인하고, 누르거나 +N을 선택하면 일시정지된 보유 상세를 엽니다. 하단 스킬 아이콘에도 효과 설명이 있습니다. 하단 하늘색 바가 가득 차면 레벨업합니다. 미니맵 아래 DPS는 최근 5초 실제 피해를 5로 나눈 값이며 범위 피해를 포함합니다. 공격력에는 거리·적 체력 등 조건부 유물 효과를 포함하지 않습니다.</p><p><b>기록·저장</b> 진행 중 약 2초마다 저장합니다. 가방·선택·일시정지·다른 탭 전환·화면 크기 변경 시 멈추고 저장합니다. 시작 화면의 이어하기로 같은 브라우저에서 재개하세요. 브라우저 저장 공간을 지우면 이 도전도 사라집니다. 입구의 도전 기록에서 JSON 백업을 받을 수 있습니다. 가져온 기록이 있어도 다른 기기의 온라인 등록 권한은 옮겨지지 않습니다. 한 도전은 한 탭에서만 진행하세요.</p><p><b>소환·회복 지원 적</b> 3~8층 일반 방에는 납골술사 또는 성가 수도사가 나타날 수 있습니다. 시전 중 최대체력 10% 피해나 빙결로 끊으세요. 돌 수호체는 동시 2체·총 4체까지이며 성장 보상을 주지 않습니다. 수도사는 벽 너머·보스·추적자·자신을 회복하지 않고, 아군 최대 체력의 20%를 횟수 제한 없이 치유합니다.</p><p><b>봉인 추적자</b> 하강 2~8층 일반 방에는 층당 최대 한 번 거대한 추적자가 나타날 수 있습니다. 고정 방향 돌진을 옆으로 피한 뒤 별도로 표시되는 !! 2♥ 부채꼴에서 벗어나세요. 벽 충돌과 중량 베기 뒤에는 긴 빈틈이 생깁니다. 처치하면 90XP·정수 1개와 물약을 얻으며 물약이 가득 차면 체력 정수를 추가로 남깁니다.</p><p><b>귀환</b> 내려갈수록 광폭화 적의 수와 탄막이 강해집니다. 지나온 방과 시설 상태는 유지됩니다. 사용하지 않은 샘물을 남겨두면 귀환에 도움이 됩니다. 샘물 단독 방은 30% 확률로 비어 있고, 나머지는 최대 3마리입니다. 샘물방 25%에는 상자가 함께 등장하며 일반방 편성으로 싸웁니다. 샘물과 상자는 전멸 후 각각 사용합니다. 미니맵은 방문한 방과 그 방의 문만 보여줍니다. 열쇠 획득 후 귀환 경로 버튼으로 최단/위험 회피 경로를 표시할 수 있습니다. 초록 방은 적 수가 적고, 붉은 방에는 포화 정예가 있습니다.</p></div><button id="closeInfo">돌아가기</button>`;}
export function downloadJSON(name,data){const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
export function diagnostic(s,notes=''){return {release:RELEASE,createdAt:new Date().toISOString(),notes,run:s?{id:s.runId,seed:s.seed,status:s.status,floor:s.floor+1,room:s.room,time:s.elapsed,key:s.key,player:s.player,metrics:s.metrics,bestiary:s.bestiary,combatLog:s.combatLog,lastHit:s.lastHit}:null};}

export function journalMarkup(s){const discovered=Object.keys(enemyGuide).filter(k=>s.bestiary?.[k]);return '<small>EXPEDITION JOURNAL</small><h2>이번 원정 기록</h2><div class="guide"><p>시드 '+s.seed+' · 유물 '+(relicSummary(s.player))+'</p><h3>층별 탐험</h3>'+s.floors.map((_,f)=>'<p>'+(f+1)+'층 · '+timeString(s.metrics?.floorTimes?.[f]||0)+' · 피해 '+(s.metrics?.floorDamage?.[f]||0)+'하트</p>').join('')+storyTracesMarkup(s)+growthRecordMarkup(s)+'<h3>최근 피격 / 보호막</h3>'+((s.combatLog||[]).slice().reverse().map(h=>'<p>'+timeString(h.time)+' · '+h.floor+'층 · '+escapeHtml(h.source)+' · '+(h.blocked?'보호막 방어':h.amount+'하트')+'</p>').join('')||'<p>아직 기록이 없습니다.</p>')+'<h3>목격한 적 '+discovered.length+'/'+Object.keys(enemyGuide).length+'</h3>'+discovered.map(k=>'<article class="journal-enemy"><div class="journal-enemy-heading"><canvas class="journal-portrait" width="160" height="160" data-enemy="'+k+'" role="img" aria-label="'+enemyGuide[k].name+' 모습"></canvas><b>'+enemyGuide[k].name+'</b></div>'+(k==='demon'?'<div class="journal-parts">'+remnantParts.map(part=>'<figure><canvas class="journal-portrait" width="160" height="160" data-enemy="demon" '+(remnantSeal(s)?.version===2?'data-remnant-art="2" ':'')+'data-part="'+part+'" role="img" aria-label="'+remnantPartName(part,s)+' 모습"></canvas><figcaption>'+remnantPartName(part,s)+'</figcaption></figure>').join('')+'</div>':'')+'<p>'+enemyTip(s,k)+'<br>처치 '+s.bestiary[k].kills+'회'+(k==='slime'?' (분열체 포함)':'')+' · 목격한 특성 '+(s.bestiary[k].traits.map(t=>eliteNames[t]).filter(Boolean).join(', ')||'일반')+'</p>'+enemyLoreMarkup(s,k)+'</article>').join('')+'<p>아직 만나지 않은 적은 표시하지 않습니다. 기록은 이번 도전의 관찰이며 과거 피격을 소급 추정하지 않습니다.</p></div><button id="closeJournal">돌아가기</button>';}

export function deathSummaryMarkup(s){
 const hits=(s.combatLog||[]).filter(h=>h.amount>0&&!h.blocked&&h.time<=s.elapsed&&s.elapsed-h.time<=15).slice(-3).reverse();
 if(!hits.length)return '<div class="guide"><p>사망 직전 15초 동안 기록된 피해가 없습니다.</p></div>';
 return '<div class="guide death-summary"><h3>사망 직전 피격 · 최근 15초</h3>'+hits.map((h,i)=>'<p><b>'+(i===0?'마지막 피해':Math.max(0,s.elapsed-h.time).toFixed(1)+'초 전')+'</b> · '+escapeHtml(h.source)+' · −'+h.amount+'♥</p>').join('')+'</div>';
}

export function resultOverviewMarkup(s,scene=''){
 const won=s.status==='won';
 const highest=s.key?s.floors.length:Math.max(s.floor+1,s.floors.findLastIndex(rooms=>rooms.some(r=>r.seen))+1);
 const stats=[['도전 시간',timeString(s.elapsed)],['최고 도달 층',`${highest}/${s.floors.length}층`],['성장',`LV ${s.player.level}`],['처치',`${s.kills}체`]];
 const exit=s.floors[0]?.find(r=>r.type==='exit');
 const seal=exit?.finalEscape;
 const steps=[['탈출 열쇠',s.key?'획득':'미획득',s.key]];
 if(finalEscapeRequired(s)){
  let detail='미도달';
  if(seal?.ready)detail='개방';
  else if(seal){
   const seconds=Math.max(0,Math.ceil(finalEscapeDuration(seal)-seal.elapsed));
   detail=seal.shadowVersion===1?`그림자 ${seal.wave}/${SHADOW_WAVE_TIMES.length} · ${seconds}초 남음`:`개문까지 ${seconds}초 남음`;
  }else if(s.key&&exit?.seen&&s.floor===0&&s.floors[0][s.room]===exit)detail='봉인 앞 도달';
  steps.push(['마지막 봉인',detail,seal?.ready]);
 }
 steps.push(['탑 탈출',won?'성공':s.key?`${s.floor+1}층에서 종료`:'미도달',won]);
 return `<div class="result-head"><div class="result-head-copy"><small>${won?'THE WAY HOME':'THE SPIRE REMEMBERS'}</small><h2>${won?'탑에서 탈출했습니다':'도전이 끝났습니다'}</h2><p>${won?escapeHtml(returnResultText(s)):'이번 원정은 끝났지만 기록은 남았습니다.'}</p>${returnEpilogueMarkup(s)}</div>${scene?`<div class="result-scene">${scene}</div>`:''}</div><div class="result-metrics">${stats.map(([label,value])=>`<div><span>${label}</span><strong>${value}</strong></div>`).join('')}</div><ul class="result-journey" aria-label="원정 진행도">${steps.map(([label,value,done])=>`<li${done?' class="result-journey-done"':''}><span>${label}</span><strong>${value}</strong></li>`).join('')}</ul>`;
}

export function resultFatalHitMarkup(s){
 if(s.status!=='dead'||!s.lastHit?.amount)return '';
 const hit=s.lastHit,key=hitEnemyKey(hit),name=key?enemyGuide[key].name:hit.source;
 const portrait=key?`<canvas width="160" height="160" data-enemy="${key}" ${key==='demon'&&remnantSeal(s)?.version===2?'data-remnant-art="2"':''} aria-hidden="true"></canvas>`:'';
 return `<section class="result-fatal-hit" aria-label="마지막 일격">${portrait}<div><h3>마지막 일격</h3><strong>${escapeHtml(name)}</strong><p>${hit.source!==name?escapeHtml(hit.source)+' · ':''}${hit.floor}층 · −${hit.amount}♥</p></div></section>`;
}

export function resultRetryMarkup(s){
 const sameSeed=s.generationVersion>=17&&Number.isInteger(s.seed)&&s.seed>=0&&s.seed<=4294967295;
 return `<div class="result-retry" role="group" aria-label="다시 도전"><button class="primary" id="retryNew"><strong>새 지도에서 도전</strong><span>새 시드로 처음부터 시작</span></button>${sameSeed?'<button id="retrySeed"><strong>같은 시드로 재도전</strong><span>같은 시드에서 새 빌드로 시작</span></button>':''}</div>`;
}

export function resultBuildMarkup(s){
 const groups=[['습득 기술',buildEntries(s,'skills')],['획득 유물',buildEntries(s,'relics')],
  ['수집 정수',buildEntries(s,'essences').filter(e=>s.player.essenceCounts?.[e.id]>0)]];
 const cards=groups.map(([label,items])=>`<section class="result-loot-group"><h3>${label}</h3>${items.length?`<ul>${items.map(item=>`<li>${item.icon}<strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.tag)}</small></li>`).join('')}</ul>`:'<p>획득 없음</p>'}</section>`).join('');
 const peak=s.metrics?.floorDamage?.some(n=>n>0)?`${s.metrics.floorDamage.indexOf(Math.max(...s.metrics.floorDamage))+1}층`:'없음';
 return `<section class="result-build">${cards}<details><summary>생존 기록</summary><dl><div><dt>받은 피해</dt><dd>${s.metrics?.damageTaken||0}하트 · 보호막 방어 ${s.metrics?.shields||0}회</dd></div><div><dt>최대 피해 층</dt><dd>${peak}</dd></div>${s.metrics?.ultimateDamage!==undefined?`<div><dt>궁극기 기록 피해</dt><dd>${Math.round(s.metrics.ultimateDamage)}</dd></div>`:''}<div><dt>마지막 피격</dt><dd>${s.lastHit?escapeHtml(s.lastHit.source):'피격 기록 없음'}</dd></div></dl></details></section>`;
}

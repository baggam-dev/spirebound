import {REMNANT_TITLE} from './remnant-hunt.js';

export const enemyGuide={
 skeletonWarrior:{name:'해골 전사',tip:'모르도의 빠른 검병. 팔을 젖히면 일반 베기, 몸을 낮추면 고정 방향 대시 베기입니다. 옆으로 피하고 공격 뒤 빈틈을 노리세요. 소환체는 성장 보상을 주지 않습니다.'},
 skeletonArcher:{name:'해골 궁수',tip:'모르도의 빠른 궁수. 부채꼴5발·벽 반사1회·일자3연사 중 무작위로 쏩니다. 예고선과 활의 방향을 보고 움직이세요. 소환체는 성장 보상을 주지 않습니다.'},
 ossuarySummoner:{name:'납골술사',tip:'등불로 돌 수호체를 소환합니다. 시전 중 최대체력 10% 피해나 빙결로 중단. 동시2·총4체 한정이며 소환사를 처치하면 수호체도 무너집니다.'},
 choirCantor:{name:'성가 수도사',tip:'벽 너머·보스·추적자·수문장·다른 지원술사·자신을 제외한 아군 한 체의 최대 체력 20%를 회복합니다. 횟수 제한이 없으므로 먼저 처치하세요. 녹색 연결선을 보고 시전 피해나 빙결로 끊거나 먼저 처치하세요.'},
 ossuaryMinion:{name:'봉인 돌 수호체',tip:'납골술사의 돌 소환체. 짧은 주먹 예고를 피하세요. 경험치·정수·물약·랭킹 처치 보상은 없으며 소환사가 죽거나 18초가 지나면 무너집니다.'},
 pursuer:{name:'봉인 추적자',tip:'하강 일반 방의 거대한 중장병. 강화된 체력으로 추적하다 고정 방향으로 돌진한 뒤 별도 예고로 2하트 중량 베기를 합니다. 벽 충돌과 베기 후 빈틈을 노리세요. 90XP·정수·회복 보상.'},
 roamingElite:{name:'유랑 유물사냥꾼',tip:'입장 전에 정해지는 강한 수호 정예. 가까운 적의 피해를 줄이므로 우선 제압하세요. 54XP와 정수 1개, 드물게 유물을 남깁니다.'},
 kald:{name:'왕의 방패, 칼드',tip:'왕실 문장이 새겨진 큰 방패로 길을 막는 수문장. 방패 돌진 뒤 별도 예고의 2연속 베기를 합니다. 측면으로 피하고 장애물로 돌진을 막으세요.'},
 vera:{name:'별의 눈, 베라',tip:'별빛 렌즈와 초승달 장궁을 쓰는 수문장. 빠르게 거리를 조절하며 5발·4발·1발 연속 별빛 사격과 고리 탄막을 쏩니다. 마지막 조준을 보고 옆으로 피하세요.'},
 demonBat:{name:'폭렬 박쥐',tip:'작고 빠른 공중 자폭몹. 타깃을 0.5초 예고한 뒤 고정 방향으로 직진해 접촉·종점·벽에서 폭발합니다. 선과 폭발 원의 옆으로 벗어나세요.'},
 spikeNest:{name:'심연 가시핵',tip:'고정된 자리에서 발밑에 가시를 예고합니다. 예고 지점을 벗어나세요.'},
 demonSoldier:{name:'악마 병사',tip:'짧은 보폭을 실어 전진하며 대각으로 한 번 벱니다. 몸 앞의 이동 구간까지 보고 옆으로 피하세요.'},
 demonArcher:{name:'악마 사수',tip:'고정 조준 후 두 갈래 화살을 발사합니다.'},
 demonCaptain:{name:'악마 부대장',tip:'먼 거리에서는 돌진 후 별도 예고를 둔 도끼 마무리를 합니다. 가까우면 돌진 없이 도끼만 쓰며 연계 뒤 빈틈이 큽니다.'},
 demon:{name:REMNANT_TITLE,tip:'층 안에 흩어진 손·발·눈·코·입을 격파해 봉인조각 5개로 큰 문을 여세요. 문 안의 완전체를 쓰러뜨린 뒤 동시에 나타나는 다섯 부위를 모두 격파하세요. 돌진선과 내려찍기 원 밖으로 피하세요.'},
 commander:{name:'서리군단장 벨카르',tip:'측면을 돌며 빠른 측면 이동과 네 갈래에서 여섯 갈래로 강화되는 빙결 연사·고정 조준 저격·벽 반사탄을 씁니다. 저격선과 화살비 착탄 지점에서 벗어나고 점멸 뒤 위치를 확인하세요.'},
 king:{name:'타락한 왕, 모르도',tip:'해골왕 → 봉인 균열 → 육신을 되찾은 대악마의 세 단계. 보라 전조를 피하고 장병기가 멈추면 공격하세요. 해골 전사·궁수를 1/2페이즈5초, 3페이즈 3.8초마다 부르며 세트마다1체는 정예입니다.'},
 astralSniper:{name:'별자리 저격수',tip:'현재 위치와 이동 방향 앞의 두 지점을 고정해 시간차로 두 발 쏩니다. 두 조준선을 확인하고 방향을 바꾸세요.'},
 gravityMage:{name:'인력술사',tip:'예고된 인력 결절이 잠깐만 약하게 끌어당깁니다. 경계 밖으로 빠지거나 시전자를 먼저 제압하세요.'},
 starKnight:{name:'성운 기사',tip:'방패를 앞세워 짧게 전진한 뒤 방향을 고정해 벱니다. 측면으로 돌아가고 방패를 내리는 회복 때 공격하세요.'},
 starBearer:{name:'별무리 운반체',tip:'별균열을 충전한 뒤 주변 170px 아군의 다음 공격 준비를 한 번 앞당깁니다. 충전 중 우선 처치하세요.'},
 royalGuard:{name:'망령 근위병',tip:'멀리서는 할버드로 좁고 길게 찌르고 밀착하면 짧은 자루치기를 합니다. 뒤보다 옆으로 피하고 무기를 회수할 때 공격하세요.'},
 pulseTurret:{name:'맥동 포탑',tip:'십자 방향으로 네 발을 쏜 뒤 별도 예고와 함께 45도 다른 십자 네 발을 쏩니다. 두 발사축 사이로 이동하세요.'},
 riftHunter:{name:'균열 사냥꾼',tip:'출발·도착 균열을 예고하고 옆으로 이동해 벤 뒤 원래 자리로 돌아갑니다. 도착점과 고정된 전방을 피하고 복귀 뒤 공격하세요.'},
 strafer:{name:'횡단 사수',tip:'벽에 막히면 사격 위치를 찾아 우회하고, 측면으로 이동하며 평행 탄막을 발사합니다.'},
 ringcaster:{name:'고리술사',tip:'고리 탄막의 넓은 틈으로 통과하세요.'},
 ambusher:{name:'매복 사냥꾼',tip:'멀리서는 돌진해 측면을 파고들고, 가까이서는 짧게 예고한 뒤 찌릅니다.'},
 chaser:{name:'추격자',tip:'짧은 준비 후 넓은 전방 베기를 합니다. 뒤나 측면으로 벗어나고 장애물로 막으세요.'},
 charger:{name:'돌진병',tip:'멀리서는 고정된 방향으로 돌진하고, 가까이 붙으면 짧게 예고한 뒤 도끼로 벱니다. 측면으로 피하세요.'},
 archer:{name:'연사 궁수',tip:'장애물을 우회해 사선을 확보한 뒤 조준을 고정하고 연사합니다. 예고 방향을 벗어나세요.'},
 scatter:{name:'산탄 사수',tip:'엇갈린 부채꼴 탄막. 가까이 붙으면 피할 공간이 줄어듭니다.'},
 brute:{name:'도약 거인',tip:'가까이서는 짧게 예고한 뒤 주먹으로 내려치고, 멀리서는 도약합니다. 주먹 전방과 착지 원을 피하세요.'},
 laser:{name:'광선 포대',tip:'예고 후 굵은 광선이 방 끝까지 이어집니다. 장애물이 광선을 막습니다.'},
 ricochet:{name:'반사 사수',tip:'빠른 탄환이 벽에 한 번 반사됩니다. 등 뒤로 돌아오는 탄도 확인하세요.'},
 flower:{name:'독 꽃봉우리',tip:'움직이지 않습니다. 착탄 예고를 피하고 장판이 사라질 때까지 거리를 두세요.'},
 minislime:{name:'미니 슬라임',tip:'독성 군체의 소환체. 처치해도 경험치와 회복 보상을 주지 않습니다.'},
 warden:{name:'녹슨 탑의 파수꾼',tip:'원형·부채꼴·회전·십자포화와 내려찍기. 내려찍기는 목표 위치를 고정합니다.'},
 prism:{name:'프리즘의 수호자',tip:'반사 결정탄·오중 광선·회전 연사. 광선 예고 방향에서 벗어나세요.'},
 slime:{name:'독성 군체',tip:'거대 1 → 중형 2 → 소형 4. 모든 분열체를 처치해야 끝납니다.'}
};
export function enemyKey(e){if(e.roamingElite)return 'roamingElite';if(e.gateTitle&&e.type==='starKnight')return 'kald';if(e.gateTitle&&e.type==='astralSniper')return 'vera';return e.type==='boss'?(e.variant||'warden'):e.type;}
export function enemyName(e){if(e.remnantVersion===1)return ({hand:'잔해의 손',foot:'잔해의 발',eye:'봉인 눈가면',nose:'봉인 코가면',mouth:'봉인 입가면',core:REMNANT_TITLE})[e.part]||'봉인의 잔해';if(e.variant==='demon')return ({hand:'대악마의 손',foot:'대악마의 발',eye:'대악마의 눈',nose:'대악마의 코',mouth:'대악마의 입',core:'대악마 본체'})[e.part]||enemyGuide.demon.name;return Object.hasOwn(enemyGuide,enemyKey(e))?enemyGuide[enemyKey(e)].name:'알 수 없는 적';}
export function observeRoom(s,room){
 for(const e of room.enemies){const key=enemyKey(e);if(!Object.hasOwn(enemyGuide,key))continue;const entry=(s.bestiary??={})[key]??={kills:0,traits:[]};if(e.elite&&!entry.traits.includes(e.elite))entry.traits.push(e.elite);}
}
export function recordDefeat(s,e){if(!Object.hasOwn(enemyGuide,enemyKey(e)))return;observeRoom(s,{enemies:[e]});const entry=s.bestiary?.[enemyKey(e)];if(entry)entry.kills++;}
export function hitEnemyKey(hit){
 if(Object.hasOwn(enemyGuide,hit?.enemy))return hit.enemy;
 const source=hit?.source;
 if(typeof source!=='string')return null;
 const aliases={'프리즘':'prism','꽃봉우리':'flower','잔해의 손':'demon','잔해의 발':'demon','봉인 눈가면':'demon','봉인 코가면':'demon','봉인 입가면':'demon','봉인의 거상':'demon','대악마':'demon','헬 플레임':'demon','서브제로 메테오':'demon'};
 for(const [key,{name}] of Object.entries(enemyGuide))if(source===name||source.startsWith(name+' '))return key;
 for(const [name,key] of Object.entries(aliases))if(source===name||source.startsWith(name+' '))return key;
 return null;
}
export function recordHit(s,source,amount,blocked,attacker){
 if(!amount&&!blocked)return;
 const hit={source,time:s.elapsed,floor:s.floor+1,room:s.room,amount,blocked};
 if(attacker?.type){
  const key=enemyKey(attacker);
  if(Object.hasOwn(enemyGuide,key))hit.enemy=key;
 }
 (s.combatLog??=[]).push(hit);s.combatLog=s.combatLog.slice(-10);
 if(amount){s.lastHit=hit;const totals=s.metrics.floorDamage??=Array(s.floors.length).fill(0);totals[s.floor]=(totals[s.floor]||0)+amount;}
}

export function enemyTip(s,key){
 if(key==='demon'&&s){
  if(s.floors?.[7]?.some(r=>r.remnantSeal?.version===2))return '탑의 큰 봉인문을 지키던 거상 아르카는 다섯 인장에 몸을 나눠 봉인했습니다. 수호체가 지키는 조각 다섯 개를 모으면 봉인문 안에서 몸을 되찾습니다. 몸이 부서지면 깨어난 여덟 파편을 모두 쓰러뜨리세요.';
  if(s.remnantHuntVersion!==1)return '손·발, 눈·코·입, 벽 너머 본체의 세 단계를 차례로 무너뜨리세요. 본체의 좌우 팔 휘두르기 범위 밖으로 피하세요.';
 }
 return enemyGuide[key]?.tip||'';
}

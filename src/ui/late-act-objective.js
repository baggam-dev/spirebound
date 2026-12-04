import {finalEscapeDuration} from '../world/final-escape.js';

export function lateActObjective(run,room){
 if(run.campaign!=='expanded'||run.bossLayoutVersion!==1||run.practice||run.status!=='playing')return '';
 if(run.key&&run.floor===0&&room.type==='exit'){
  const escape=room.finalEscape;
  if(escape?.ready)return '포털 개방 · 남은 적을 피해 탈출하세요';
  if(escape)return '포털 개방까지 '+Math.max(0,Math.ceil(finalEscapeDuration(escape)-escape.elapsed))+'초 · 생존이 목표';
  return '마지막 봉인에 접근해 탈출 포털을 여세요';
 }
 if(run.key)return '';
 if(run.floor===7&&room.remnantSeal&&room.used)return '아르카 격파 · 보상을 회수하고 9층으로';
 if(run.floor===8)return run.floors[8].some(r=>r.type==='boss'&&r.used)?'벨카르 격파 · 10층 왕좌로':'군단장 벨카르를 격파하고 왕좌로 가세요';
 if(run.floor===9)return '모르도를 격파해 탑의 열쇠를 되찾으세요';
 return '';
}

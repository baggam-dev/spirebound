// Only the player's primary arrow advances the mark. Split, repeat, turret and seeker shots do not multiply it.
export const SNIPER_RANGE=260;
export const isExecutionTarget=(e,hp=e.hp)=>e.type!=='boss'&&!e.summoned&&hp>0&&hp/e.max<=.35;

// Receives the visible, living targets in distance order.
export function precisionTarget(player,targets){
 const nearest=targets[0];
 if(!nearest||!player.precision)return nearest;
 const distance=e=>Math.hypot(e.x-player.x,e.y-player.y);
 const nearestDistance=distance(nearest);
 if(player.evolutions?.precision==='sniper'&&nearestDistance>=SNIPER_RANGE){
  return targets.find(e=>e.precisionHits>0&&e.precisionTime>0&&distance(e)<=nearestDistance+90)??nearest;
 }
 if(player.evolutions?.precision==='execution'){
  const range=Math.min(nearestDistance+65,300);
  return targets.find(e=>isExecutionTarget(e)&&distance(e)<=range)??nearest;
 }
 return nearest;
}
export function precisionMultiplier(p,e,distance=SNIPER_RANGE){
 const stacks=e.precisionHits||0,threshold=p.evolutions?.precision==='sniper'?2:3;
 let factor=1.55+(p.precision-1)*.3;
 if(stacks>=threshold-1)factor*=p.evolutions?.precision==='sniper'?(distance>=SNIPER_RANGE?1.85:1.55):p.precision>=2?2:1.8;
 else if(stacks)factor*=1+(p.weakpoint||0)*.1;
 if(e.hp/e.max<=.35){
  const execution=p.evolutions?.precision==='execution';
  const finish=(p.finisher||0)*.15+(execution?.20:0);
  factor*=1+(execution?Math.min(.60,finish):finish);
 }
 return factor;
}
export function recordPrecisionHit(p,e){
 const threshold=p.evolutions?.precision==='sniper'?2:3;
 e.precisionHits=((e.precisionHits||0)+1)%threshold;
 e.precisionTime=4;
}
export function tickPrecision(e,dt){if(e.precisionTime===undefined)return;e.precisionTime=Math.max(0,e.precisionTime-dt);if(!e.precisionTime)e.precisionHits=0;}

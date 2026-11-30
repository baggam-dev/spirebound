const groups=new WeakMap();
export function bindDefenses(enemies){for(const e of enemies)groups.set(e,enemies);}
export function prismShielded(e,enemies=groups.get(e)||[]){return e.variant==='prism'&&enemies.some(n=>n.hp>0&&n.summoned&&n.summoner===e.id);}
export function absorbDemonShield(e){if(e.variant!=='demon'||e.part!=='foot'||!e.demonShield)return false;e.demonShield=false;return true;}
export function enemyDamageFactor(e,source){if(absorbDemonShield(e))return 0;const exposed=e.part==='core'&&e.remnantHuntVersion===1&&e.opening>0;const base=exposed?1.25:e.variant==='king'&&e.hp/e.max<=.3?1.2:prismShielded(e)?1/3:e.protected?.5:1;if(e.type==='starKnight'&&(e.darkAttack?.kind==='slash'||e.highAttack?.kind==='guard'&&['advance','windup'].includes(e.highAttack.stage))&&source&&Number.isFinite(source.x)&&Number.isFinite(source.y)){const a=Math.atan2(source.y-e.y,source.x-e.x)-(e.highAttack?.aim??e.darkAttack.aim);if(Math.cos(a)>.35)return base*.65;}return base;}

// Broken masonry silhouettes shared by rendering, body collision and attack line tests.
// Presentation-independent, deterministic geometry; no saved fields or gameplay RNG.
const cache=new WeakMap();
function hash(o){let n=Math.imul(Math.round(o.x)+37,73856093)^Math.imul(Math.round(o.y)+53,19349663)^Math.imul(Math.round(o.w)+Math.round(o.h)*31,83492791);n=Math.imul(n^(n>>>16),1274126177);return (n^(n>>>13))>>>0;}
export function stoneFragments(o){
 const old=cache.get(o);if(old&&old.type===o.type&&old.x===o.x&&old.y===o.y&&old.w===o.w&&old.h===o.h&&old.hole===!!o.demonHole&&old.bolt===!!o.demonBolt)return old.parts;
 let parts=[o];
 // Outer boundary strips, tiny connector strips and non-stone furniture remain solid.
 if(o.type==='wall'&&!o.demonHole&&!o.demonBolt&&o.x>=25&&o.y>=35&&o.x+o.w<=935&&o.y+o.h<=508&&o.w>=26&&o.h>=26){
  const n=hash(o),limit=Math.min(20,Math.floor(Math.min(o.w,o.h)*.34/2)*2);
  const corners=Array.from({length:4},(_,i)=>((n>>>(i*5))%3===0?0:Math.min(limit,8+4*((n>>>(i*5+2))%4))));
  if(!corners.some(Boolean))corners[n%4]=limit;
  const leftAttached=o.x<=27,rightAttached=o.x+o.w>=933;
  const buttress=(leftAttached!==rightAttached)&&o.w>=85&&o.h>=85;
  const pillar=!leftAttached&&!rightAttached&&o.y>=100&&o.y+o.h<=440&&o.w>=46&&o.w<=105&&o.h>=46&&o.h<=108;
  if(buttress){
   // Keep the courses against the perimeter intact. Break back the room-facing corner.
   corners[leftAttached?0:1]=0;corners[leftAttached?2:3]=0;
   const innerTop=leftAttached?1:0,innerBottom=innerTop+2;
   const deep=Math.min(Math.floor(o.w*.52),Math.floor(o.h*.65),48+n%29);
   const atTop=o.y+o.h>=480||o.h>=180||n%2===0;
   corners[atTop?innerTop:innerBottom]=deep;
  }else if(pillar){
   const first=n%4;
   corners[first]=Math.floor(Math.min(o.w,o.h)*.49);
   corners[first^3]=Math.max(7,Math.floor(Math.min(o.w,o.h)*.22));
  }
  const [tl,tr,bl,br]=corners,ys=new Set([0,o.h]);
  const step=buttress?5:pillar?3:2;
  for(let y=step;y<Math.max(tl,tr);y+=step)ys.add(y);
  for(let y=step;y<Math.max(bl,br);y+=step)ys.add(o.h-y);
  if(tl||tr)ys.add(Math.max(tl,tr));
  if(bl||br)ys.add(o.h-Math.max(bl,br));
  const levels=[...ys].sort((a,b)=>a-b);parts=[];
  for(let i=0;i<levels.length-1;i++){
   const y=levels[i],h=levels[i+1]-y;
   const left=Math.max(0,tl-y,bl-(o.h-y-h)),right=Math.max(0,tr-y,br-(o.h-y-h));
   if(left+right<o.w)parts.push(Object.freeze({x:o.x+left,y:o.y+y,w:o.w-left-right,h,type:'wall'}));
  }
 }
 const result=Object.freeze(parts);cache.set(o,{type:o.type,x:o.x,y:o.y,w:o.w,h:o.h,hole:!!o.demonHole,bolt:!!o.demonBolt,parts:result});return result;
}

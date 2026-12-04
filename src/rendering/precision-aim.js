import {isExecutionTarget,SNIPER_RANGE} from '../combat/precision.js';

const targets=new WeakMap();

export function trackPrecisionAim(run,room,target){
 if(target&&run.player.precision&&run.player.evolutions?.precision)targets.set(run,{room,target});
 else targets.delete(run);
}

export function drawPrecisionAim(ctx,run,room,reduced=false){
 const aim=targets.get(run);
 if(aim?.room!==room||!room.enemies.includes(aim.target))return;
 const {target}=aim,p=run.player,style=p.evolutions?.precision;
 if(target.hp<=0)return;
 if(style==='sniper'&&target.precisionHits>0&&target.precisionTime>0&&Math.hypot(target.x-p.x,target.y-p.y)>=SNIPER_RANGE){
  drawPrecisionAimMark(ctx,target,style,reduced);
 }
 if(style==='execution'&&isExecutionTarget(target))drawPrecisionAimMark(ctx,target,style,reduced);
}

export function drawPrecisionAimMark(ctx,target,style,reduced=false){
 const sniper=style==='sniper',radius=target.type==='boss'?39:25;
 const y=target.y-(target.type==='boss'?31:18);
 ctx.save();
 ctx.translate(Math.round(target.x),Math.round(y));
 ctx.strokeStyle='#17131b';
 ctx.lineWidth=3.5;
 const trace=()=>{
  ctx.beginPath();
  for(const side of [-1,1]){
   ctx.moveTo(side*(radius-6),-8);
   if(sniper){
    ctx.lineTo(side*radius,-8);
    ctx.lineTo(side*radius,8);
   }else ctx.lineTo(side*(radius-12),0);
   ctx.lineTo(side*(radius-6),8);
  }
 };
 trace();ctx.stroke();
 ctx.globalAlpha*=reduced?.7:.95;
 ctx.strokeStyle=sniper?'#f2d391':'#f3a28e';
 ctx.lineWidth=1.5;
 trace();ctx.stroke();
 ctx.fillStyle=ctx.strokeStyle;
 for(const side of [-1,1]){
  if(sniper)ctx.fillRect(side*(radius+5)-1,-1,3,3);
  else for(const offset of [-3,2])ctx.fillRect(side*(radius+5)-1,offset,2,2);
 }
 ctx.restore();
}

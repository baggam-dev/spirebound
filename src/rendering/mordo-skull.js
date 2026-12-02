// Crown and jaw bounds in the existing phase-one sheets. Body and weapon pixels
// stay at their original positions; the smaller crown is anchored at the neck.
const boxes={
 'reference-mordo-frames-v1.png':[[77,40,26,29],[263,43,29,26],[466,47,31,28],[57,194,32,31],[262,194,31,30],[479,210,29,34]],
 'feedback-bosses-v1.png':[[187,24,93,86],[591,24,91,90]].map(b=>b.map(v=>v*1024/900)),
 'mordo-phase1-reference-atlas.png':[[251,76,77,88],[720,106,76,85]].map(b=>b.map(v=>v*1774/900)),
 'mordo-presentation-poses-v2.png':[[119,85,77,79],[368,84,79,78],[645,76,81,76],[140,340,73,77]].map(b=>b.map(v=>v*1536/900)),
 'mordo-presentation-phases-v1.png':[[232,714,92,92],[622,763,100,99]].map(b=>b.map(v=>v*1024/900)),
};
export function fitMordoSkull(canvas,file,index,frameX,frameY,scale){
 const box=boxes[file]?.[index];
 if(!box||typeof document==='undefined')return canvas;
 const [sx,sy,sw,sh]=box;
 const x=Math.floor((sx-frameX)*scale),y=Math.floor((sy-frameY)*scale);
 const w=Math.ceil(sw*scale),h=Math.ceil(sh*scale);
 const scratch=document.createElement('canvas');scratch.width=w;scratch.height=h;
 const g=scratch.getContext('2d'),c=canvas.getContext('2d');
 if(!g||!c)return canvas;
 // Separate the crown and skull from the shoulders at the diagonal of the jaw.
 for(const [ctx,dx,dy] of [[g,0,0],[c,x,y]]){
  ctx.save();ctx.beginPath();ctx.moveTo(dx,dy);ctx.lineTo(dx+w,dy);
  ctx.lineTo(dx+w*.95,dy+h*.66);ctx.lineTo(dx+w*.73,dy+h);
  ctx.lineTo(dx+w*.31,dy+h);ctx.lineTo(dx+w*.12,dy+h*.72);
  ctx.closePath();ctx.clip();
  if(ctx===g)ctx.drawImage(canvas,-x,-y);else ctx.clearRect(x,y,w,h);
  ctx.restore();
 }
 const width=Math.round(w*.79),height=Math.round(h*.80);
 c.save();c.imageSmoothingEnabled=false;
 c.drawImage(scratch,x+Math.round((w-width)*.5),y+h-height,width,height);
 c.restore();return canvas;
}

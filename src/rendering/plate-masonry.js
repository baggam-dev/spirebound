// Cap, shadow face, mortar and warm/cool edge accents for the ten room illustrations.
const materials=[
 ['#394451','#202a36','#171d26','#5d6b77'],['#484039','#2f2623','#211a19','#71604b'],
 ['#4d4236','#32271f','#231c18','#77614a'],['#34464f','#1d3039','#15232b','#58717a'],
 ['#434638','#292f23','#1c231a','#686e54'],['#4c3730','#32231e','#241815','#74503f'],
 ['#394255','#262e40','#191e2c','#5d6980'],['#433749','#292131','#1b1622','#685470'],
 ['#324252','#202d3c','#151e2a','#536879'],['#473734','#2c2021','#1f1619','#735442'],
];

function paintStoneTexture(c,texture,n,x,y,w,h,opacity){
 if(!texture)return;
 // Sample the authored perimeter, below the playable floor and clear of animated doors.
 const sx=46+n%838,sy=509+(n>>>10)%10;
 c.globalAlpha=opacity;
 c.drawImage(texture,sx,sy,34,16,x,y,w,h);
 c.globalAlpha=1;
}

export function drawPlateRock(c,o,floor,texture){
 const [cap,face,mortar,highlight]=materials[floor]??materials[0];
 const {x,y,w,h}=o,n=(Math.imul(Math.round(x),2246822519)^Math.imul(Math.round(y),1597334677))>>>0;
 const cut=5+n%7,ridge=Math.round(h*(.59+(n%5)*.035)),split=Math.round(w*(.42+(n%7)*.03));
 c.save();c.translate(x,y);c.imageSmoothingEnabled=false;
 c.fillStyle='#0a0b1270';c.fillRect(4,h-4,w-3,6);
 c.fillStyle='#0a0b1230';c.fillRect(7,h+2,w-7,3);
 c.beginPath();c.moveTo(0,cut);c.lineTo(cut,1);c.lineTo(w-2*cut,0);c.lineTo(w,cut);
 c.lineTo(w,h-cut);c.lineTo(w-cut,h);c.lineTo(cut,h);c.lineTo(0,h-cut/2);c.closePath();c.clip();
 c.fillStyle=cap;c.fillRect(0,0,w,h);
 for(let dy=0;dy<h;dy+=16)for(let dx=0;dx<w;dx+=34){
  paintStoneTexture(c,texture,(n+dx*13417+dy*3719)>>>0,dx,dy,34,16,.52);
 }
 c.fillStyle=face;c.globalAlpha=.74;
 c.beginPath();c.moveTo(0,ridge-4);c.lineTo(split,ridge+2);c.lineTo(w,ridge-5);c.lineTo(w,h);c.lineTo(0,h);c.closePath();c.fill();
 c.globalAlpha=1;c.strokeStyle=mortar;c.lineWidth=2;
 c.beginPath();c.moveTo(split+5,0);c.lineTo(split-3,ridge*.46);c.lineTo(split,ridge+2);c.lineTo(split+6,h);c.stroke();
 c.strokeStyle=highlight;c.lineWidth=1;c.beginPath();c.moveTo(1,ridge-5);c.lineTo(split-5,ridge+1);c.moveTo(split+4,ridge);c.lineTo(w-1,ridge-6);c.stroke();
 c.restore();
}

function paintWallBond(c,{side,axis,start,end},cap,face,mortar,highlight,texture){
 const span=end-start;
 if(span<18)return;
 const horizontal=side==='top'||side==='bottom',inward=side==='top'||side==='left'?1:-1;
 c.save();
 c.transform(horizontal?1:0,horizontal?0:1,horizontal?0:inward,horizontal?inward:0,horizontal?0:axis,horizontal?axis:0);
 // A recessed bed crosses the joint. Wide individual stones alternate with the narrower wall courses.
 const outside=side==='bottom'?16:10;
 c.fillStyle=face;c.fillRect(start,-outside,span,outside+7);
 c.fillStyle=highlight;c.globalAlpha=.55;c.fillRect(start,5,span,2);c.globalAlpha=1;
 const count=Math.max(1,Math.round(span/44));
 for(let i=0;i<count;i++){
  const width=Math.min(24,Math.floor(span/count)-6),x=Math.round(start+(i+.5)*span/count-width/2);
  const depth=i%2?14:20;
  c.fillStyle=mortar;c.fillRect(x-2,-outside,width+4,outside+depth+3);
  c.fillStyle=cap;c.fillRect(x,-outside,width,outside+depth);
  paintStoneTexture(c,texture,(Math.imul(x,2246822519)^Math.imul(axis,1597334677))>>>0,x,-outside,width,outside+depth,.79);
  c.fillStyle=highlight;c.globalAlpha=.6;c.fillRect(x+1,-outside+1,width-2,2);
  c.fillRect(x+2,4,width-4,1);c.globalAlpha=1;
  c.fillStyle=face;c.fillRect(x,depth-4,width,4);
  c.fillStyle='#070c1428';c.fillRect(x+3,-2,width-6,2);
 }
 c.restore();
}

export function paintPlateMasonry(c,walls,edges,floor,bounds,texture,doorFrames=[]){
 const [cap,face,mortar,highlight]=materials[floor]??materials[0];
 const exposed=[],attached=[];
 for(const edge of edges){
  const {side,axis}=edge;
  const joins=side==='top'?axis<=bounds.y+48:
   side==='bottom'?axis>=bounds.y+bounds.height-41:
   side==='left'?axis<=bounds.x+27:axis>=bounds.x+bounds.width-27;
  (joins?attached:exposed).push(edge);
 }
 c.save();
 c.imageSmoothingEnabled=false;
 // Cast shadows outward. The masonry itself stays inside the collision silhouette.
 for(const {side,axis,start,end} of exposed){
  if(side!=='bottom'&&side!=='right')continue;
  for(let n=0;n<8;n+=2){
   c.fillStyle=n<2?'#0b0d1280':n<4?'#0b0d1250':'#0b0d1226';
   if(side==='bottom')c.fillRect(start,axis+n,end-start,2);
   else c.fillRect(axis+n,start,2,end-start);
  }
 }
 c.beginPath();for(const p of walls)c.rect(p.x,p.y,p.w,p.h);c.clip();
 c.fillStyle=mortar;for(const p of walls)c.fillRect(p.x,p.y,p.w,p.h);
 const tiles=new Set();
 for(const {x,y,w,h} of walls)for(let row=Math.floor(y/18);row*18<y+h;row++){
  const shift=(row&1)*18,by=row*18;
  for(let col=Math.floor((x-shift)/36);col*36+shift<x+w;col++){
   const id=row*64+col;if(tiles.has(id))continue;tiles.add(id);
   const bx=col*36+shift,n=(Math.imul(row+41,2654435761)^Math.imul(col+71,1597334677))>>>0;
   c.fillStyle=cap;c.fillRect(bx+1,by+1,34,16);
   paintStoneTexture(c,texture,n,bx+1,by+1,34,16,.82);
   c.fillStyle=n&1?'#0b101621':'#d2c2ae0c';c.fillRect(bx+1,by+1,34,16);
   c.fillStyle='#050a1440';c.fillRect(bx+3,by+14,30,2);
   c.fillStyle=highlight;c.globalAlpha=.40;c.fillRect(bx+3,by+2,12+n%16,1);c.globalAlpha=1;
   // Pixel clusters break up the cap without changing its silhouette.
   for(let i=0;i<(texture?4:16);i++){
    const detail=(Math.imul(n^i,2246822519)>>>0),dx=2+detail%29,dy=3+(detail>>>12)%11;
    c.fillStyle=i%3?'#0b111b27':'#b9b7ab22';
    c.fillRect(bx+dx,by+dy,1+(detail>>>21)%4,1+(detail>>>26)%2);
   }
   c.fillStyle=mortar;c.fillRect(bx+1,by+1,2+n%4,1);c.fillRect(bx+32,by+14,3,3);
  }
 }
 for(const {side,axis,start,end} of exposed){
  const span=end-start,horizontal=side==='top'||side==='bottom';
  if(span<=10){
   // Exposed steps reveal rough stone across the courses, following the collision contour.
   const lit=side==='top'||side==='left',width=lit?4:5;
   const x=horizontal?start:axis-(side==='right'?width:0);
   const y=horizontal?axis-(side==='bottom'?width:0):start;
   c.fillStyle=lit?highlight:face;c.globalAlpha=.72;
   c.fillRect(x,y,horizontal?span:width,horizontal?width:span);
   paintStoneTexture(c,texture,(Math.imul(axis,1597334677)^Math.imul(start,2246822519))>>>0,
    x,y,horizontal?span:width,horizontal?width:span,.33);
   c.globalAlpha=1;
   c.fillStyle=lit?'#c6c5bc35':'#080b125e';
   if(horizontal)c.fillRect(start,side==='top'?axis:axis-1,span,1);
   else c.fillRect(side==='left'?axis:axis-1,start,1,span);
   continue;
  }
  if(side==='bottom'||side==='right'){
   const depth=Math.min(side==='bottom'?12:6,Math.max(2,span));
   c.globalAlpha=.55;c.fillStyle=face;
   if(horizontal)c.fillRect(start,axis-depth,span,depth);
   else c.fillRect(axis-depth,start,depth,span);
   c.globalAlpha=1;c.fillStyle='#090d166c';
   if(horizontal)c.fillRect(start,axis-2,span,2);
   else c.fillRect(axis-2,start,2,span);
  }else{
   c.fillStyle=highlight;c.globalAlpha=.48;
   if(horizontal)c.fillRect(start,axis,span,2);
   else c.fillRect(axis,start,2,span);
   c.globalAlpha=1;
  }
 }
 c.restore();
 for(const edge of attached){
  const horizontal=edge.side==='top'||edge.side==='bottom';
  const overlapsDoor=doorFrames.some(({x,y,w,h})=>horizontal?
   edge.axis>=y-18&&edge.axis<=y+h+18&&edge.start<x+w+8&&edge.end>x-8:
   edge.axis>=x-18&&edge.axis<=x+w+18&&edge.start<y+h+8&&edge.end>y-8);
  if(!overlapsDoor)paintWallBond(c,edge,cap,face,mortar,highlight,texture);
 }
}

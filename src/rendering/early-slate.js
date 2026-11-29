// Approved composite's stone swatch. Only presentation uses this layer.
const slate=typeof Image==='undefined'?null:new Image();
if(slate)slate.src=new URL('../../assets/images/early-slate-v1.png',import.meta.url).href;
let layer=null;

export function drawEarlySlate(c,run){
 if(run.campaign!=='expanded'||run.key||run.floor>1||slate?.naturalWidth!==130||slate.naturalHeight!==128)return;
 if(!layer){
  layer=document.createElement('canvas');
  layer.width=908;layer.height=455;
  const g=layer.getContext('2d');
  g.imageSmoothingEnabled=false;
  const offsets=[0,39,78,19];
  for(let row=0;row<offsets.length;row++){
   for(let x=-offsets[row];x<layer.width;x+=130){
    g.drawImage(slate,x,row*128);
   }
  }
  g.fillStyle='#0c14264f';
  g.fillRect(0,0,layer.width,layer.height);
 }
 c.save();
 c.globalAlpha*=run.floor===0?.61:.48;
 c.drawImage(layer,26,45);
 c.restore();
}

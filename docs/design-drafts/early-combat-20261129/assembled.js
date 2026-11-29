const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const status = document.querySelector('#status');
const load = src => new Promise((resolve, reject) => {
  const im = new Image();
  im.onload = () => resolve(im);
  im.onerror = reject;
  im.src = sourceSheets[src];
});
function crop(image, box, colorKey = true) {
  const [x, y, width, height] = box;
  const surface = document.createElement('canvas');
  surface.width = width;
  surface.height = height;
  const c = surface.getContext('2d', {willReadFrequently:true});
  c.drawImage(image,x,y,width,height,0,0,width,height);
  if (colorKey) {
    const data = c.getImageData(0,0,width,height);
    for (let i=0;i<data.data.length;i+=4) {
      const [r,g,b] = data.data.subarray(i,i+3);
      if (r-g>40 && b-g>25 && b/r>.53) data.data[i+3]=0;
    }
    c.putImageData(data,0,0);
  }
  return surface;
}
const actions = {
  walk:{poses:[1,0,2,0], times:[0,.15,.3,.45], duration:.6, name:'보행'},
  shot:{poses:[3,4,5,6,0], times:[0,.14,.30,.39,.59], duration:1.1, name:'사격'},
  hurt:{poses:[7,6,0], times:[0,.18,.38], duration:.9, name:'피격'}
};
async function start() {
  const [room, scout] = await Promise.all([load('room-elements-v1.png'),load('scout-walk-study.png')]);
  const [floor,wall,door,pillar,torch,rubble] = [
    [68,65,410,404],[553,146,431,242],[1087,91,350,334],
    [186,563,185,383],[709,589,121,281],[1134,685,262,151]
  ].map((box,i)=>crop(room,box,i!==0));
  const poses = Array.from({length:8},(_,i)=>crop(scout,[i%4*384+48,i<4?116:585,288,305],false));
  let action=actions.walk, playing=false, started=performance.now();
  function select(next) { action=next; started=performance.now(); status.textContent=next.name; }
  document.querySelector('#walk').onclick=()=>select(actions.walk);
  document.querySelector('#shot').onclick=()=>select(actions.shot);
  document.querySelector('#hurt').onclick=()=>select(actions.hurt);
  const play=document.querySelector('#play');
  play.onclick=()=>{playing=!playing;started=performance.now();play.textContent=playing?'일시정지':'재생';play.setAttribute('aria-pressed',String(playing));};
  const size=document.querySelector('#size');
  size.onclick=()=>{
    const mobile=canvas.width===1280;
    canvas.width=mobile?844:1280;canvas.height=mobile?390:720;
    canvas.style.maxWidth=canvas.width+'px';size.setAttribute('aria-pressed',String(mobile));
  };
  select(actions.walk);
  function paint(now){
    const t=playing?((now-started)/1000)%action.duration:0;
    const pose=action.poses[action.times.findLastIndex(at=>at<=t)];
    ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#0a1018';ctx.fillRect(0,0,canvas.width,canvas.height);
    const s=Math.min(canvas.width/960,canvas.height/540);
    ctx.setTransform(s,0,0,s,(canvas.width-960*s)/2,(canvas.height-540*s)/2);
    ctx.imageSmoothingEnabled=false;
    ctx.save();ctx.beginPath();ctx.rect(0,0,960,540);ctx.clip();
    for(let y=96;y<540;y+=128) for(let x=0;x<960;x+=130) {
      ctx.save();ctx.translate(x+(x%260?130:0),y+(y%256===96?0:128));
      ctx.scale(x%260?-1:1,y%256===96?1:-1);ctx.drawImage(floor,0,0,130,128);ctx.restore();
    }
    for (const x of [0,205,550,755]) ctx.drawImage(wall,x,0,205,115);
    ctx.drawImage(door,402,0,156,151);
    for(const x of [365,595]){
      const glow=ctx.createRadialGradient(x,90,2,x,90,105);
      glow.addColorStop(0,'#ffab5548');glow.addColorStop(1,'#ffab5500');
      ctx.fillStyle=glow;ctx.fillRect(x-105,0,210,195);
      ctx.drawImage(torch,x-14,28,28,65);
    }
    for(const x of [228,693]){
      ctx.drawImage(pillar,x,160,48,99);ctx.drawImage(rubble,x+39,250,48,28);
    }
    const x=Math.round(372+(action===actions.walk?t*35:0)),y=361;
    ctx.fillStyle='#080c1390';ctx.beginPath();ctx.ellipse(x,y,17,4,0,0,Math.PI*2);ctx.fill();
    ctx.drawImage(poses[pose],x-31,y-63,62,63);
    if(action===actions.shot&&t>=.3&&t<.55){
      const ax=x+24+(t-.3)*840;ctx.fillStyle='#f0c990';ctx.fillRect(Math.round(ax),y-35,20,2);
    }
    ctx.restore();requestAnimationFrame(paint);
  }
  requestAnimationFrame(paint);
}
start().catch(()=>{status.textContent='시안 이미지를 불러오지 못했습니다. 시안 파일을 같은 폴더에 두고 다시 여세요.';});

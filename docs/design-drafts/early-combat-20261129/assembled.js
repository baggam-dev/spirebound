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
      if (r-g>34 && b-g>9 && b/r>.43) data.data[i+3]=0;
    }
    c.putImageData(data,0,0);
  }
  return surface;
}
const actions = {
  walk:{poses:[0,1,2,3], times:[0,.15,.3,.45], duration:.6, name:'보행'},
  shot:{poses:[3,4,5,6,0], times:[0,.14,.30,.39,.59], duration:1.1, name:'사격'},
  hurt:{poses:[7,6,0], times:[0,.18,.38], duration:.9, name:'피격'}
};
async function start() {
  const [room, scout, walkSheet] = await Promise.all([load('room-elements-v1.png'),load('scout-walk-study.png'),load('scout-walk-cycle.png')]);
  const [floor,wall,door,pillar,torch,rubble] = [
    [68,65,410,404],[553,146,431,242],[1087,91,350,334],
    [186,563,185,383],[709,589,121,281],[1134,685,262,151]
  ].map((box,i)=>crop(room,box,i!==0));
  const poses = Array.from({length:8},(_,i)=>crop(scout,[i%4*384+48,i<4?116:585,288,305],false));
  const walkFrames = Array.from({length:4},(_,i)=>{
    const cell=walkSheet.naturalWidth/4;
    const scale=walkSheet.naturalHeight/724;
    return crop(walkSheet,[Math.round(i*cell),Math.round(104*scale),Math.floor(cell),Math.round(550*scale)]);
  });
  const assetRoot='../../../assets/images/';
  const encounterArt=Promise.all([
    'chaser-masked-atlas.png','archer-masked-atlas.png','charger-masked-atlas.png',
    'warden-presentation-poses-v1.png','iaido-hero-0.png','iaido-hero-2.png','iaido-fx-1.png'
  ].map(name=>new Promise((resolve,reject)=>{
    const image=new Image();image.onload=()=>resolve(image);
    image.onerror=reject;image.src=assetRoot+name;
  })));
  const [chaser,archer,charger,warden,hero,slash,slashFx]=await encounterArt;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scenes=[
    {time:0,label:'복합전 · 궁수 사선과 돌진을 피해 아래로 이동'},
    {time:2.4,label:'반격 · 돌진이 지나간 뒤 일섬으로 접근'},
    {time:4.4,label:'수문장 · 부채꼴을 벗어날 위치 확보'},
    {time:6.4,label:'수문장 · 공격 직후 회복하는 동안 반격'},
    {time:8.7,label:'격파 · 마지막 일격 뒤 보상'}
  ];
  const sceneDuration=11.2;
  let sequence=false, stillTime=0;
  let action=actions.walk, playing=false, started=performance.now();
  let audio=null, audible=false, previous=0;
  const sound=document.querySelector('#sound');
  sound.onclick=async()=>{
    audible=!audible;
    if(audible){
      try{ audio??=new AudioContext(); await audio.resume(); }
      catch{ audible=false; }
    }
    previous=0;
    sound.textContent=audible?'소리 끄기':'소리 켜기';
    sound.setAttribute('aria-pressed',String(audible));
  };
  // Match the note timing of the existing shot and hurt cues.
  function cue(notes){
    if(!audible || audio?.state!=='running')return;
    const now=audio.currentTime;
    for(const [delay,frequency,duration,type,volume] of notes){
      const osc=audio.createOscillator(), gain=audio.createGain(), at=now+delay;
      osc.type=type;osc.frequency.value=frequency;
      gain.gain.setValueAtTime(.0001,at);
      gain.gain.exponentialRampToValueAtTime(volume,at+.005);
      gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
      osc.connect(gain);gain.connect(audio.destination);
      osc.start(at);osc.stop(at+duration);
    }
  }
  function select(next) { sequence=false;action=next; previous=0; started=performance.now(); status.textContent=next.name; }
  document.querySelector('#walk').onclick=()=>select(actions.walk);
  document.querySelector('#shot').onclick=()=>select(actions.shot);
  document.querySelector('#hurt').onclick=()=>select(actions.hurt);
  const play=document.querySelector('#play');
  play.onclick=()=>{playing=!playing;previous=0;started=performance.now();play.textContent=playing?'일시정지':'재생';play.setAttribute('aria-pressed',String(playing));};
  const size=document.querySelector('#size');
  size.onclick=()=>{
    const mobile=canvas.width===1280;
    canvas.width=mobile?844:1280;canvas.height=mobile?390:720;
    canvas.style.maxWidth=canvas.width+'px';size.setAttribute('aria-pressed',String(mobile));
  };
  function showSequence(time, autoplay=false){
    sequence=true;stillTime=time;previous=time;started=performance.now();
    playing=autoplay;play.textContent=playing?'일시정지':'재생';
    play.setAttribute('aria-pressed',String(playing));
  }
  document.querySelector('#sequence').onclick=()=>showSequence(0,true);
  document.querySelector('#mixed').onclick=()=>showSequence(.8);
  document.querySelector('#boss').onclick=()=>showSequence(7.15);
  document.querySelector('#clear').onclick=()=>showSequence(10.2);
  function mark(x,y,w,h){
    ctx.fillStyle='#d7734e44';ctx.fillRect(x,y,w,h);
    ctx.strokeStyle='#ffbb85';ctx.lineWidth=2;ctx.strokeRect(x,y,w,h);
  }
  function sprite(image,x,y,h,source=[0,0,image.naturalWidth,image.naturalHeight]){
    const [sx,sy,sw,sh]=source,w=h*sw/sh;
    ctx.fillStyle='#070b1166';ctx.beginPath();ctx.ellipse(x,y,15,4,0,0,Math.PI*2);ctx.fill();
    ctx.drawImage(image,sx,sy,sw,sh,x-w/2,y-h,w,h);
  }
  function drawEncounter(time){
    const stage=scenes.findLastIndex(scene=>scene.time<=time);
    const t=time-scenes[stage].time;
    const motion=reduced?0:t;
    if(status.textContent!==scenes[stage].label)status.textContent=scenes[stage].label;
    if(stage<2){
      if(stage===0){
        mark(285,259,419,48);
        ctx.strokeStyle='#ffe0a0';ctx.lineWidth=2;ctx.beginPath();
        ctx.moveTo(680,191);ctx.lineTo(433,360);ctx.stroke();
      }
      for(const [image,x,y] of [[chaser,400,311],[archer,680,217],[charger,stage===1?690-Math.min(1,motion/.45)*300:690,304]]){
        sprite(image,x,y,60,[0,0,image.naturalWidth/2,image.naturalHeight]);
      }
      const push=stage===1?Math.min(1,motion/.8):0;
      sprite(stage===1?slash:hero,372+push*122,391-push*79,74);
      if(stage===1&&(reduced||t>.47&&t<.88))ctx.drawImage(slashFx,465,252,116,103);
      return;
    }
    const bossX=500,bossY=266;
    if(stage===2){
      ctx.fillStyle='#d7734e48';ctx.strokeStyle='#ffbb85';ctx.lineWidth=2;
      ctx.beginPath();ctx.moveTo(bossX,bossY);ctx.arc(bossX,bossY,150,.23,2.92);
      ctx.closePath();ctx.fill();ctx.stroke();
    }
    const pose=stage===4?[560,520,490,504]:stage===3?[1050,520,486,504]:t>1.45?[0,520,560,504]:[540,0,520,520];
    sprite(warden,bossX,bossY,103,pose);
    sprite(stage>=3?slash:hero,stage===3?614-Math.min(1,motion/.8)*71:630,stage===3?340:378,74);
    if(stage===3&&t>.38&&t<.8)ctx.drawImage(slashFx,503,217,115,104);
    if(stage===4&&t>=.65){
      ctx.fillStyle='#e4bc76';
      for(let i=0;i<7;i++)ctx.fillRect(466+i*10,273+(i%3)*11,5,5);
    }
  }
  const combatCues=[
    [2.45,[[0,500,.09,'triangle',.009]]],
    [2.9,[[0,210,.055,'triangle',.018],[.006,950,.024,'square',.004]]],
    [6.86,[[0,210,.055,'triangle',.018]]],
    [8.7,[[0,78,.18,'triangle',.025],[.004,960,.04,'square',.004]]],
    [9.35,[[0,196,.18,'sine',.012],[.06,392,.22,'sine',.011]]]
  ];
  showSequence(.8);
  function paint(now){
    const t=sequence?(playing?((now-started)/1000)%sceneDuration:stillTime)
      :(playing?((now-started)/1000)%action.duration:0);
    const pose=action.poses[action.times.findLastIndex(at=>at<=t)];
    if(playing){
      if(sequence){
        for(const [at,notes] of combatCues)if(previous<at&&t>=at&&t-at<.16)cue(notes);
      }else if(action===actions.shot && previous<.3 && t>=.3 && t<.48)
        cue([[0,360,.055,'triangle',.011],[.025,240,.055,'triangle',.008]]);
      if(!sequence&&action===actions.hurt && t<previous && t<.12)
        cue([[0,190,.16,'sawtooth',.025]]);
    }
    previous=t;
    ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#0a1018';ctx.fillRect(0,0,canvas.width,canvas.height);
    const s=Math.min(canvas.width/960,canvas.height/540);
    ctx.setTransform(s,0,0,s,(canvas.width-960*s)/2,(canvas.height-540*s)/2);
    ctx.imageSmoothingEnabled=false;
    ctx.save();ctx.beginPath();ctx.rect(0,0,960,540);ctx.clip();
    for(let row=0;row<4;row++){
      const y=96+row*128, offset=[0,39,78,19][row];
      for(let x=-offset;x<960;x+=130)ctx.drawImage(floor,x,y,130,128);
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
    if(sequence){
      drawEncounter(t);
      ctx.restore();requestAnimationFrame(paint);return;
    }
    const x=Math.round(372+(action===actions.walk?t*35:0)),y=361;
    ctx.fillStyle='#080c1390';ctx.beginPath();ctx.ellipse(x,y,17,4,0,0,Math.PI*2);ctx.fill();
    ctx.save();
    ctx.translate(x,y);
    if(action===actions.walk){
      const frame=walkFrames[pose], height=58, width=height*frame.width/frame.height;
      ctx.drawImage(frame,-width/2,-height,width,height);
    }else ctx.drawImage(poses[pose],-31,-63,62,63);
    ctx.restore();
    if(action===actions.shot&&t>=.3&&t<.55){
      const ax=x+24+(t-.3)*840;ctx.fillStyle='#f0c990';ctx.fillRect(Math.round(ax),y-35,20,2);
    }
    ctx.restore();requestAnimationFrame(paint);
  }
  requestAnimationFrame(paint);
}
start().catch(()=>{status.textContent='시안 이미지를 불러오지 못했습니다. 시안 파일을 같은 폴더에 두고 다시 여세요.';});

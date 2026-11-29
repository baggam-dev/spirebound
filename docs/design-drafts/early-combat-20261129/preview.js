const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const root = '../../../assets/images/';
const files = {
  hero:'iaido-hero-0.png', slash:'iaido-hero-2.png', recover:'iaido-hero-5.png',
  fx:'iaido-fx-1.png', chaser:'chaser-masked-atlas.png', archer:'archer-masked-atlas.png',
  charger:'charger-masked-atlas.png', boss:'warden-presentation-poses-v1.png'
};
const art = {};
for (const [key,file] of Object.entries(files)) {
  const im = new Image();
  im.src = root + file;
  art[key] = im;
}
const captions = [
  '궁수의 사선을 끊으면서 추격자를 유도합니다. 작은 발사광과 짧은 화살 궤적을 배치했습니다.',
  '돌진 범위와 궁수 사선이 겹칩니다. 밝은 테두리와 모양으로 구분하고 아래쪽 회피 공간을 남깁니다.',
  '일섬의 큰 참격은 접촉 순간에 집중합니다. 적의 남은 예고는 상단 레이어에서 유지합니다.',
  '수문장이 공격 방향을 먼저 보여줍니다. 공격이 지나가면 몸을 낮추고 반격할 시간을 줍니다.',
  '마지막 타격 이후 수문장이 쓰러지고 전장이 잠잠해집니다. 보상은 짧은 정적 뒤에 나타납니다.'
];
let scene = 0, started = performance.now(), playing = false;
let reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const buttons = [...document.querySelectorAll('[data-scene]')];
function select(index) {
  scene = index;
  started = performance.now();
  document.querySelector('#caption').textContent = captions[index];
  buttons.forEach((b,i) => b.setAttribute('aria-pressed',String(i === scene)));
}
for (const b of buttons) b.onclick = () => select(Number(b.dataset.scene));
const play = document.querySelector('#play');
play.onclick = () => {
  playing = !playing;
  started = performance.now();
  play.textContent = playing ? '정지' : '재생';
};
const mobile = document.querySelector('#mobile');
mobile.onclick = () => {
  const small = canvas.classList.toggle('mobile');
  canvas.width = small ? 844 : 1280;
  canvas.height = small ? 390 : 720;
  mobile.textContent = small ? 'PC 1280×720' : '모바일 844×390';
};
const reducedButton = document.querySelector('#reduced');
function updateReduced() { reducedButton.setAttribute('aria-pressed',String(reduced)); }
reducedButton.onclick = () => { reduced = !reduced; updateReduced(); };
updateReduced();
select(0);

function rect(x,y,w,h,color) { ctx.fillStyle=color; ctx.fillRect(x,y,w,h); }
function line(x,y,xx,yy,color,width=2) {
  ctx.strokeStyle=color; ctx.lineWidth=width; ctx.beginPath();
  ctx.moveTo(x,y); ctx.lineTo(xx,yy); ctx.stroke();
}
function actor(key,x,y,height,crop) {
  ctx.fillStyle='#080b10aa'; ctx.beginPath(); ctx.ellipse(x,y,18,5,0,0,Math.PI*2); ctx.fill();
  const im=art[key];
  if (!im.naturalWidth) return;
  const [sx,sy,w,h]=crop || [0,0,im.naturalWidth,im.naturalHeight];
  const width=height*w/h;
  ctx.drawImage(im,sx,sy,w,h,Math.round(x-width/2),Math.round(y-height),width,height);
}
function grunt(key,x,y) {
  const im=art[key];
  actor(key,x,y,64,[0,0,im.naturalWidth/4,im.naturalHeight/2]);
}
function room() {
  rect(0,0,960,540,'#101722');
  for(let y=76;y<520;y+=32) for(let x=-28;x<960;x+=66){
    const xx=x+(y%64===12?31:0);
    rect(xx,y,64,30,['#252f3c','#232c36','#283241'][Math.abs((x+y)%3)]);
    rect(xx,y,64,2,'#323c48');
  }
  for(let x=0;x<960;x+=48) {rect(x,14,46,42,'#303b4c');rect(x,58,46,15,'#1b232e');}
  rect(435,12,90,65,'#080d15');rect(435,14,5,63,'#656372');rect(520,14,5,63,'#656372');
  for(const x of [365,595]){
    const glow=ctx.createRadialGradient(x,65,4,x,65,100);
    glow.addColorStop(0,'#ffa85155');glow.addColorStop(1,'#ffa85100');
    rect(x-100,0,200,165,glow);
    rect(x-4,57,8,13,'#e59648');rect(x-2,55,4,9,'#ffdf9d');
  }
  for(const x of [225,735]){
    rect(x,182,49,96,'#111821');rect(x,178,45,66,'#394454');rect(x+4,180,5,61,'#525d6a');
  }
}
function render(now) {
  let age=(now-started)/1000;
  if (playing && age>=2.6) { select((scene+1)%captions.length); age=0; }
  const t=playing&&!reduced?age:0.95;
  ctx.setTransform(1,0,0,1,0,0);rect(0,0,canvas.width,canvas.height,'#080d15');
  const scale=Math.min(canvas.width/960,canvas.height/540);
  ctx.setTransform(scale,0,0,scale,(canvas.width-960*scale)/2,(canvas.height-540*scale)/2);
  ctx.imageSmoothingEnabled=false;room();
  if (scene<3) {
    const rush=scene===2?Math.min(1,t/0.8):0;
    grunt('chaser',365+(reduced?0:Math.sin(t*3)*12),336);
    grunt('archer',704,215);
    grunt('charger',691,333);
    if (scene>0) {
      rect(270,283,426,48,'#ff875733');
      ctx.strokeStyle='#ffad83';ctx.lineWidth=2;ctx.strokeRect(270,283,426,48);
      line(701,184,428,387,'#ffe0a1',2);
    } else {
      const x=704-(t%1)*260;line(x,200,x-20,210,'#ffe4a7',2);
    }
    actor(rush>0.85?'recover':rush>0?'slash':'hero',355+rush*194,408-rush*71,82);
    if(scene===2 && t<1.15 && art.fx.naturalWidth){
      ctx.globalAlpha=reduced?.4:Math.max(.2,1-t/1.4);
      ctx.drawImage(art.fx,437,235,205,148);ctx.globalAlpha=1;
    }
  } else {
    const death=scene===4;
    const crop=death?[560,520,490,504]:t<.9?[540,0,520,520]:t<1.45?[0,520,560,504]:[1050,520,486,504];
    if(!death && t<1.45) {
      ctx.fillStyle='#f99e573b';ctx.strokeStyle='#ffc880';ctx.lineWidth=3;ctx.beginPath();
      ctx.moveTo(490,250);ctx.arc(490,250,150,.22,2.92);ctx.closePath();ctx.fill();ctx.stroke();
    }
    actor('boss',490,250,105,crop);
    actor(death?'recover':'hero',370,410,82);
    if (death && t>.8) for(let i=0;i<7;i++){
      const x=465+i*9,y=254+(i%3)*11;rect(x,y,4,4,'#edc279');
    }
  }
  requestAnimationFrame(render);
}
requestAnimationFrame(render);

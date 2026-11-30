// Combat advice shared by rewards, evolution choices and the equipped build.
const fairyTip='요정 운용 · 세 종류의 요정을 모으면 요정왕 후보가 열립니다.';
const skillTips={
 pierce:'관통 사격 · 적을 일렬로 모아 뒤쪽까지 맞히세요.',
 split:'갈래 사격 · 적이 퍼졌을 때 여러 각도를 동시에 견제하세요.',
 rollMastery:'회피 강화 · 일섬, 잔영 지뢰, 질풍 회피 중 하나로 진화합니다.',
 sunFairy:fairyTip,
 snowFairy:fairyTip,
 stormFairy:fairyTip,
 fairyKing:'요정 운용 · 요정왕이 공격하는 동안 다음 회피 위치를 잡으세요.'
};
const evolutionTips={
 rollMastery:{
  slash:'발도 돌진 · 적의 예고 공격을 피한 뒤 빈틈을 가로질러 베세요.',
  mines:'설치 전투 · 적이 쫓아올 길에 지뢰를 남기고 빠져나가세요.',
  swift:'기동 회피 · 빠른 회피로 포위망을 벗어나 다시 거리를 잡으세요.'
 },
 ultimate:{
  burst:'집중 포격 · 적이 모이는 위치에 화살비를 떨어뜨리세요.',
  turret:'설치 전투 · 석궁 사거리 안으로 적을 유도하세요.'
 }
};

export function buildPlaystyleTip(skill,evolution){
 return evolutionTips[skill]?.[evolution]??skillTips[skill]??'';
}

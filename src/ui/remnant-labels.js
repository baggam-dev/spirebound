// Labels follow enemyName() combat terminology. Omitted run means the current catalog.
export const remnantParts=Object.freeze(['hand','foot','eye','nose','mouth','core']);
const revised=Object.freeze({hand:'잔해의 손',foot:'잔해의 발',eye:'봉인 눈가면',nose:'봉인 코가면',mouth:'봉인 입가면',core:'봉인의 거상'});
const legacy=Object.freeze({hand:'대악마의 손',foot:'대악마의 발',eye:'대악마의 눈',nose:'대악마의 코',mouth:'대악마의 입',core:'대악마 본체'});
export const remnantPartName=(part,run)=>((!run||run.bossLayoutVersion===1)?revised:legacy)[part]||'';

export const remnantTactics={
 core:{attack:'석제 인장을 풀어 조각 다섯 개를 모으면 도전할 수 있습니다. 완전체는 충격파와 광선, 흡기와 턱 맥동, 양손 내려치기를 연계하며, 격파 뒤 여덟 부위가 깨어납니다.',response:'첫 공격을 피한 뒤 다음 예고를 확인하세요. 양손 공격 뒤 무릎을 꿇으면 드러난 가슴 인장을 노리세요.'},
 hand:{attack:'손을 펴면 손끝 다섯 발, 주먹을 쥐면 직선 돌진입니다.',response:'주먹이 향한 쪽의 옆으로 피하고, 펼친 손끝 사이로 빠지세요.'},
 foot:{attack:'점프 착지 뒤 검은 발자국이 잠시 통행을 막습니다. 발을 옆으로 눕히면 원형으로 쓸어냅니다.',response:'착지 그림자 밖으로 이동하고 발자국을 우회하세요. 발이 눕는 동안에는 거리를 벌리세요.'},
 eye:{attack:'삼방향 광선을 쏘거나, 사라졌다가 다른 위치에서 직선 광선을 쏩니다.',response:'광선 사이에 서고, 점멸 뒤에는 새로 나타난 눈의 조준을 확인하세요.'},
 nose:{attack:'이동 경로에 독을 남기고 벽에 한 번 튀는 탄환 두 발을 쏩니다.',response:'독을 가로지르지 말고, 벽에 맞아 돌아오는 탄의 방향을 확인하세요.'},
 mouth:{attack:'가까이서 원형 맥동을 일으킵니다. 턱을 벌린 뒤 돌진해 물면 2하트 피해를 주고 회복합니다.',response:'턱을 벌리면 옆으로 피하세요. 헛문 직후 잠깐 멈출 때 반격할 수 있습니다.'}
};

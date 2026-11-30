# 왕의 유물함 도트 시안

10층 보스방 배경 소품을 왕관형 뚜껑과 흑석 받침이 있는 대형 왕실 유물함으로 디자인했다.

- 입장부터 뚜껑과 사슬이 잠긴 유물함을 표시한다. 실제 상호작용 좌표에 두고 전투 중에는 봉인에 옅은 보랏빛만 둔다.
- 모르도 최종 격파 때 사슬이 풀리고 뚜껑이 들리며 금빛이 바닥에 퍼진다. 유물 선택 창은 가까이 가서 열도록 한다.
- 보상 선택 또는 건너뛰기 후에는 뚜껑이 열린 상태에서 빛만 꺼진다. 저장에서 재개할 때는 현재 보상 상태의 포즈로 시작하고 격파 연출을 되풀이하지 않는다.
- 실사용 자산으로 다듬을 때 바닥 조명과 파편을 본체에서 분리하고, 받침의 위치를 공통 기준점으로 사용한다. 보스·위험 예고보다 전투 중 상자의 대비를 낮춘다.

## 생성 출처

내장 imagegen을 사용해 잠금·개방을 나란히 보여주는 불투명 콘셉트 보드를 생성했다. 아래는 생성 프롬프트다.

One wide two-panel art-direction board for Spirebound, an original dark fantasy top-down pixel-art roguelike. Show exactly the same monumental royal relic coffer in two game states, left sealed and right newly opened, side by side at the same camera angle and relative scale on a dark blue-black stone floor. 3/4 top-down dungeon sprite perspective, front and top visible, crisp intentionally chunky clusters, 16-bit detailed pixels, dark values and restrained highlights. A wide usable reliquary box with a distinct hinged low domed crown-shaped lid on a shallow onyx plinth, heavy aged gold filigree, dark violet enamel, small garnet gemstones, gothic stepped frame and symmetrical chains connecting lid to socket. Left: sealed heavy closed lid, two taut diagonal chains, faint violet seal on the clasp. Right: same untouched base, lid visibly tilted back on hinge, chains dropped beside sides, warm ivory-gold light emanating from interior illuminating the nearby floor, a few small purple seal shards and floating golden pixel motes. Make it imposing and opulent, still clearly a chest to open, not a temple. Clear silhouettes scaled equally with visual margins. Two panels read immediately on a phone. Pure visual comparison, no text, no numbers, no UI, no characters, no logos. Limit tall architecture to the object itself. Wide landscape composition.

## 게임 자산

내장 imagegen에 잠금·개방 보드를 참조로 넣어 투명한 두 상태를 제작했다. 프롬프트는 배경·조명·파편을 제거하고, 왕관형 보라색 뚜껑과 붉은 보석·금박·흑석·사슬·카메라를 유지하며, 잠금 상태는 왼쪽, 개방 상태는 오른쪽에 두는 지시였다.

연결 파일은 assets/images/royal-reliquary-v1.png다. 같은 배율로 축소해 공통 받침 기준선에 정렬한 232×112 RGBA 시트이며 셀은 각각 116×112다. 배경 투명도와 두 칸 사이 여백을 확인했다. 게임 위치는 모르도 등장 좌표를 피한 오른쪽 (700,132)이며, 빛과 파편은 런타임에서 별도 적용한다.

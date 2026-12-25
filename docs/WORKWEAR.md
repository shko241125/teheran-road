# 해솔은 무엇을 입고 뛰나

[작업복으로 걷기](http://127.0.0.1:4173/?studio=gear) · [같은 카메라에서 전후 비교](http://127.0.0.1:4173/showcase/index.html#build-21) · [두 동작이 담긴 등강복 GLB](http://127.0.0.1:4173/studio/Haesol-Ascent.glb)

![등강복을 입고 전력 질주하는 윤해솔](screens/gear21-web-sprint.jpg)

## 현장 장비 설계

- [살로몬 여성용 하이킹화](https://www.salomon.com/en-us/product/quest-4-gore-tex-lg5238)와 [스카르파 미드컷 접근화](https://us.scarpa.com/products/rapid-xt-mid-gtx-womens)에서 발목 주변의 덧댐, 혀와 끈의 관계, 앞코와 뒤꿈치의 굽 모양을 살폈다. [직접 그린 단면](../src/boots.js)을 발목 회전 중심 기준으로 배치했다. 게임 속 신발 바깥 길이는 284.5mm, 폭은 110.4mm다. 밑창이 닿는 면을 회전 중심에서 99mm 아래에 유지하고 앞코를 들어 올렸다. 일곱 쌍의 끈 구멍과 끈은 가죽 윗면과 같은 곡면을 따라간다.
- [현장용 배낭의 손잡이, 가슴 버클, 조임 끈](https://www.tasmaniantiger.info/en/product/tt-modular-daypack-l/)을 살폈다. [219번 수신 가방](../src/field-pack.js)은 끈을 조이는 위아래 두 곳에 주름을 만들고 가운데 수신부를 감쌌다. 안테나, 충전량과 야간 표식은 그대로 보인다. 착석할 때는 시트 안에 가방을 그리지 않는다.
- [장갑 한 짝](../src/gloves.js)에 손바닥 하나와 다섯 손가락의 마디를 세 개씩 넣었다. 달리면 손을 오므리고 웅크려 손을 내밀면 편다. 무전 조작 시 검지에 따로 값을 준다. [손과 무릎 검사](simulation/gear21.json)에서 검지 가운데 마디의 굽힘은 약 3.6~48.7°였다.
- 소매와 바지는 양쪽을 따로 붙인 경계에서 갈라졌다. 천을 이어 관절에 따라 휘게 하고 안쪽과 바깥쪽의 늘어나는 범위를 달리했다. 무릎 앞의 보조 관절은 계단에서 발의 위치를 정한 뒤 최종 무릎 각도의 절반을 쓴다. [보호대](../src/patella.js)는 이 관절에 붙었다. [주머니](../src/pouch.js)의 뒤판은 허벅지 둘레를 따른다. 초기 주머니의 주름이 너무 어두워졌던 정점 색상도 보정했다.
- 원화의 바탕이 무릎과 소매 옆으로 섞이던 곳은 [앞뒤 도안의 좌우 경계](../src/garment-uv.js)를 각각 다시 짚었다. 자체 제작 원화와 수치로 작성한 곡면을 썼다. 상용 게임 모델, 실존 배우의 얼굴이나 실물 제품의 텍스처를 가져오지 않았다. 제품 설명에서 확인한 구조와 게임용으로 정한 치수는 구분한다.

## 확인 결과

| 대상 | 측정 내용 |
|---|---|
| [작업복](simulation/suit21.json)과 [등강복](simulation/rescue21.json) | 웹에서 복장별 19가지 자세를 촬영했다. 이 중 16쌍을 비교 화면에 실었다. |
| [이전 도안](simulation/fabric20.json)과 [수정본](simulation/fabric21.json) | 회색 바탕과 연결된 도안 밖을 읽은 삼각형 중심이 34,431개 중 757개에서 43,063개 중 0개로 줄었다. 의도적 반사띠를 빼고 원화 혼합 비율 48% 이상, 세로 257~1,092픽셀 구간을 검사했다. 안쪽 회색과 저해상도 필터링은 별도다. |
| [평지 작업복](simulation/boots-suit21.json)과 [등강복](simulation/boots-ascent21.json) | 2.35~6.35m/s 구간의 속도 11개, 복장과 발마다 한 주기를 180등분했다. 총 7,920개 발 자세 중 접지 표본 2,808개에서 최대 접지 높이 오차와 지지 발목 이동은 0.01mm 단위 반올림으로 0이다. |
| [삼성역 계단](simulation/tread21.json) | 3개 구간, 양방향, 두 복장, 5가지 속도에서 18,848개 발 자세를 측정했다. 지지 표본 7,524개에서 밑창 하단과 디딤판의 간격은 설계 여유 4mm였다. |
| [실제 바지 표면](simulation/gear21.json) | 1,272×817과 390×844에서 4,608개 무릎 자세를 측정했다. 최대 굽힘 약 131.4°에서까지 관절과 정면 중앙의 가까운 정점 사이 깊이 변화는 최대 0.044mm 미만이었다. 전체 정점의 충돌을 보장하는 수치로 해석할 수 없다. |
| [독립 파일](simulation/ascent-asset.json)과 [전시실](simulation/studio21.json) | 20,613,236바이트, 높이 1,700mm, 메시 61개, 삼각형 519,986개, 관절에 연결한 메시 7개. 걷기와 달리기 각 68트랙으로 내보내 재로딩했다. Khronos 검사 오류와 경고는 0개였다. |

현장 차림과 등강복은 같은 애니메이션을 쓴다. 소매와 보호대, 주머니에 실시간 천 충돌은 적용하지 않았다. 게임에서 무전기를 다루거나 강아지를 쓰다듬는 동작은 게임 상황에서만 재생된다. 독립 파일은 등강복으로 걷기와 전력 질주를 볼 때 쓴다. 모바일 결과는 Mac의 Chrome 터치 에뮬레이션으로 측정했다. 휴대전화 발열과 장시간 사용 시의 성능은 별도 확인이 필요하다.

## 재현 방법

먼저 `npm run build`와 `npm start`를 실행한다. 다른 터미널에서 아래 검사를 실행할 수 있다. 독립 파일을 다시 만들었다면 빌드를 다시 실행해야 전시실에 반영된다.

```sh
npm test
npm run qa -- --gear
npm run qa -- --fabric
npm run qa -- --operator --range --boots=suit21
npm run qa -- --ascent --range --boots=ascent21
npm run qa -- --tread
npm run qa -- --dodge
npm run qa -- --headStudy --outfit --tag=suit21
npm run qa -- --headStudy --outfit --climb --tag=rescue21
npm run qa -- --occupant
npm run qa -- --asset
npm run build
npm run qa -- --studio
```

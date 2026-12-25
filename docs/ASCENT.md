# 등강복을 입은 윤해솔

[전시 페이지](http://127.0.0.1:4173/showcase/index.html#build-12) · [직접 회전하기](http://127.0.0.1:4173/?studio=ascent) · [전신](screens/climb-full.jpg) · [근접](screens/climb-face.jpg) · [등판](screens/climb-pack.jpg) · [운전석](screens/climb-car.jpg)

게임에서 H 또는 메뉴의 윤해솔을 누르고 **등강복**을 고른다. 장비 적용을 누르면 보행, 달리기, 운전석과 무전 장면에 반영한다. 전시 링크와 취소는 기존 장비를 유지한다. 등강기는 고층 통신 작업을 위한 소품이다. 이 판에서는 등반 기능이나 물리적인 추락 방지 기능을 제공하지 않는다.

## 모델의 출발점

액션 어드벤처에서 읽기 쉬운 실루엣, 움직일 때의 장비 반응과 도구의 위치를 연구했다. 기존 주인공인 복구 기사 윤해솔의 얼굴과 배경을 유지했다. 타 작품의 3D 데이터·게임 파일·캐릭터 의상이나 배우 스캔을 들여오지 않았다.

- [사이즈코리아 20대 여성 체형 분류](https://sizekorea.kr/human-info/body-shape-class/age-gender-body?age=20&gender=F)의 체형군별 평균과 [치수 기록](../data/model-proportions.json)을 참고했다. 네 집단 평균의 범위는 인구 백분위와 의미가 다르다. [게임 속 대기 자세](simulation/ascent-fit.json)는 부츠·머리카락 포함 약 1,700mm, 어깨 관절 1,328mm다. 인체의 어깨점과 회전축, 무릎 기준점과 무릎 관절은 위치가 다르다.
- [Petzl CORAX LT WOMEN](https://www.petzl.com/en/Sport/Harnesses/CORAX-LT-WOMEN)의 다리 고리와 허리띠 구성, 장비 휴대 방식을 참고했다. 고정용 끈 네 줄은 캐릭터 골반과 각 허벅지 사이의 현재 거리로 길이와 회전을 결정한다. 카라비너는 가감속하는 팔다리와 지면 충격에 반응한다. 제품 이미지나 제조사 도면을 게임에 넣지 않았다.
- [등강복](../src/ascent.js)과 [휴대 장비](../src/rigging.js)는 직접 만든 단면, 봉제선과 곡선 부품으로 조립한다. 팔은 위팔과 아래팔을 지나는 연속 표면에 두 관절의 가중치를 배분했다. 목깃·흉부 무전기·시계·구조 로프와 219 표시는 3차원 부품이다. [얼굴](HAESOL.md)에 미세한 주근깨와 뺨의 흙먼지, 잔머리를 추가했다.

## 달리기와 바닥 접촉

[Fukuchi 등 공개 달리기 자료 v5](https://doi.org/10.6084/m9.figshare.4543435.v5)의 처리된 오른쪽 하지 자료에서 3가지 속도당 101시점의 무릎 굽힘, 고관절 각도 및 수직 지면반력 기록을 읽었다. RBDS004~015로 회복기의 굽힘과 피크 시점, 지지 구간을 정하고 RBDS016~027로 비교했다. 원자료와 개인별 기록은 배포하지 않는다. 아래 각도 단위는 도다.

| 속도 | 기존 최대 굽힘 | 조정용 12명 중앙값 | 게임 | 별도 12명 중앙값 | 별도 기록과의 주기 전체 평균 절대 차이 중앙값 |
|---|---:|---:|---:|---:|---:|
| 2.5m/s | 65.30 | 92.04 | 91.99 | 93.32 | 8.97 |
| 3.5m/s | 88.00 | 107.00 | 105.50 | 108.44 | 10.09 |
| 4.5m/s | 108.24 | 119.23 | 119.00 | 120.99 | 11.23 |

[조정 전](simulation/gait-before12.json) · [조정 표본](simulation/gait-fit12.json) · [별도 표본](simulation/gait-holdout12.json)

반력의 마지막 유한 표본은 지지 종료 시점의 근사치다. 게임의 허벅지 각도는 수직선을 기준으로 삼는다. 골반을 기준으로 측정한 고관절과 차이가 남고 뒤로 뻗을 때 차이가 크다. 6.35m/s 전력 질주는 외삽했다. 임상적 운동 분석에 쓸 수 없다.

처음에는 2.35와 6.35m/s에서만 밑창을 확인했다. 중간 속도를 추가하자 [4.5m/s에서 발밑이 최대 45.61mm](simulation/heel-before12.json) 떴다. 지지 시간에 따라 골반이 가장 낮아질 시점과 높이를 옮겼다. 보행 전환 구간 2.446m/s에서 남은 2.2mm도 무릎에 여유를 주어 고쳤다.

- [수학적 검사](simulation/heel-fit12.json)는 11개 속도에서 2,400시점 × 양발을 검사한다. 별도 단위 검사에서는 0.02m/s 간격의 201개 속도를 훑는다.
- [Chrome의 실제 부츠](simulation/boots-ascent12.json)는 11개 속도 × 180시점 × 2개 발에서 각 발 6,366개 정점의 최저 높이를 확인했다. 지지 중 최저점 높이와 발목의 앞뒤 미끄러짐은 0.01mm 단위에서 0이었다. 평지의 일정 속도를 재현한 검사다. 비탈길, 속도 변화나 급선회는 다른 조건이다.

## GLB 재생과 검증

[파일을 다시 불러온 얼굴](screens/climb-asset-face.jpg) · [전신](screens/climb-asset.jpg) · [질주](screens/climb-asset-sprint.jpg) · [규격과 형상 비교](simulation/ascent20-asset.json)

같은 컴퓨터에서 `npm start`를 실행해 둔 다음 아래 명령을 사용한다. Chrome이 필요하다. `models/Haesol-Ascent.glb`는 게임과 분리해 생성하며 초기 다운로드에 포함되지 않는다.

```sh
npm run qa -- --asset
npm run qa -- --ascent --boots=ascent12 --range
node scripts/stride.mjs docs/simulation/heel-fit12.json --range
```

[제작 도구](../scripts/export-glb.js)는 게임에서 생성한 메시를 내보내며, 얼굴의 투영과 홍채 셰이더를 정면 시선의 UV 텍스처로 굽는다. [12판](simulation/ascent12-asset.json)은 정점 230,379개와 삼각형 403,922개를 가진 62개 메시로 구성됐다. 관절 계층, 양팔의 스키닝, 얼굴·눈썹 각각의 Focus, Relief, Breath 변형 및 제자리 Walk, Sprint 두 클립을 담았다. 12판은 각 클립 31개 변환 채널을 보존했다. [20판의 얼굴과 머리](PORTRAIT.md)에서는 머리카락 스킨과 관절 6개를 추가했다. 63개 메시와 삼각형 447,718개로 구성된 [20판 파일 검사](simulation/ascent20-asset.json)에서 각 클립 36개 채널이 유지됐다. 게임 내 실시간 눈동자, 눈꺼풀, 특수 재질, 관성 계산은 뷰어에서 근사하거나 고정한다. 삼각형 수가 많아 원본 GLB는 감상·편집용이다.

연구 자료 재계산은 Figshare의 같은 버전에서 처리된 텍스트 24개를 .tools/pose-ref에 준비한 개발 환경에서 실행할 수 있다.

```sh
node scripts/gait-study.mjs .tools/pose-ref docs/simulation/gait-fit12.json
node scripts/gait-study.mjs .tools/pose-ref docs/simulation/gait-holdout12.json --holdout
```

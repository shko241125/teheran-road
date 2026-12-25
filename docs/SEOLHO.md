# 설호 S

[삼성역 출발](http://127.0.0.1:4173/?studio=pair) · [차량만 보기](http://127.0.0.1:4173/?studio=seolho) · [13판 전시](http://127.0.0.1:4173/showcase/index.html#build-13) · [앞](screens/seolho-head.jpg) · [옆](screens/seolho-side.jpg) · [뒤](screens/seolho-tail.jpg) · [실내](screens/seolho-inside.jpg)

G 또는 일시정지 → 차고에서 세 번째 차량을 선택한다. 색상은 다섯 가지다. 등강복을 입은 윤해솔과 함께 보려면 첫 번째 링크로 들어가 **장비와 차량 함께 적용**을 누른다. 미리보기에서 닫기를 누르면 이전 차와 장비를 유지한다. V 또는 카메라 버튼을 누르면 운전석에서 달릴 수 있다.

## 차체 비례를 정한 방법

[포르쉐가 공개한 992.2 911 카레라 쿠페 제원표](https://newsroom.porsche.com/dam/jcr%3A86fc9a9b-ece1-4cca-9930-39a78e89baf3/992.2%20911%20Carrera%20and%20Carrera%20Cabriolet%20Technical%20Specifications.pdf.PDF)의 기본형 사양을 [수치 기록](../data/model-proportions.json)과 [차축·타이어 계산](../src/fastback.js)에 사용했다. 외형 치수는 mm 단위다.

| 항목 | 앞 | 뒤 |
|---|---:|---:|
| 윤거 | 1,591 | 1,557 |
| 타이어 | 235/40 ZR19 | 295/35 ZR20 |
| 림 너비 | 8.5인치 | 11.5인치 |
| 계산한 바깥지름 | 670.6 | 714.5 |
| 브레이크 디스크 | 350 × 34 | 350 × 28 |
| 캘리퍼 피스톤 수 | 6 | 4 |

총길이 4,542, 너비 1,852, 미러 포함 2,033, 높이 1,298, 축거 2,450으로 설정했다. [측면 사진](https://garagem360.com.br/porsche-911-carrera-2025/)의 1,180px 폭 보기에서 앞끝·앞축·뒤축·뒤끝의 x 좌표를 약 140, 330, 855, 1,048로 읽었다. 길이만으로 사진의 축거를 역산하면 약 2,626으로 제원과 차이가 난다. 원근과 판독 오차를 고려해 축거는 제원으로 고정하고 남은 길이 2,092를 사진 속 양 끝 비율 190 대 193으로 나눴다. 앞 돌출 길이는 약 1,038, 뒤는 1,054로 추정했다.

[전면과 휠](https://finder.porsche.com/br/pt-BR/details/porsche-911-carrera-2025-usado-9PR79D), [후면과 지붕선](https://www.diepresse.com/19044441/auch-basis-muss-sein-porsche-911-ohne-chichi), [실내 구조](https://coolhunting.com/design/a-look-inside-the-2025-porsche-911-carrera/)를 사진으로 대조했다. 외부 모델 원본, 상표, 제품 사진을 배포물에 넣지 않았다. [차체](../src/seolho.js), [창과 기둥](../src/fastback-glass.js), [계기판](../src/touring-dash.js)은 직접 만든 설호 전용 곡면과 부품이다. 모터스포츠 시뮬레이션이나 제조사 인증 도면에 쓰기에는 정밀도가 부족하다.

## 달릴 때 확인할 부분

- 앞뒤 바퀴 반경이 달라 같은 거리를 이동해도 회전수에 차이가 난다. 안쪽과 바깥쪽 앞바퀴는 서로 다른 각도로 돌아간다. 브레이크 디스크는 휠을 따라 회전하고 캘리퍼는 축에 남는다.
- 속도 22~32m/s에서 뒤 날개가 최대 95mm 솟는다. 화면 효과 줄임을 켜면 접어 둔다. 제동등과 후진등은 운전 상태에 맞춰 켜진다.
- 손으로 감은 스티어링 휠 봉제선, 패들, 속도와 충전을 보여주는 계기, 임무 시간에 따라 움직이는 보조 초침을 만들었다. 빗길에서 두 와이퍼가 곡면을 따른다. 기존 두 차의 와이퍼에도 잘못된 좌표를 만드는 벡터 접근을 수정했다.
- 차량의 가속·제동·회전은 게임 내 길이와 교통량에 맞췄다. 수치가 실제 자동차 성능과 다르다. [첫 조정](simulation/three-cars-first13.json)에서 설호가 여섯 조건 모두 가장 빨랐다. 최고속도와 가속, 회전을 낮춰 [두 번째 주행](simulation/three-cars13.json)에서 차종별 장점이 갈리도록 했다. 각 차로 세 경로를 두 방식, 24개 교통 출발 시점으로 주행했다. 재도전을 포함해 432회 모두 도착했다. 숙련 입력의 기록 도전 평균은 해태 GT 60.34초, 설호 S 60.57초, 모아 R 65.82초였다. 고정된 제어 규칙으로 비교한 결과라 사람의 난이도 평가는 별도로 필요하다.

## 검증과 모델 파일

[차축과 외곽](simulation/seolho-size.json) · [실제 조작](simulation/seolho-qa13.json) · [이전 차량 회귀 검사](simulation/chassis13.json) · [다시 읽은 GLB](simulation/seolho-asset.json) · [차체](screens/coupe-asset.jpg) · [뒤 날개](screens/coupe-asset-back.jpg)

1. 브라우저의 월드 변환을 거친 정점에서 차체 최대 길이, 미러 포함 너비와 높이를 1mm 단위로 확인했다. 미러의 위치를 직육면체로 제외한 폭은 1,852였다. 바퀴·휠 경계 표본 395,864개에서 아치 설계 반지름까지의 최소 간격은 16.1mm였다. 이는 설계 단면에 대한 검사로, 차체와 타이어 사이의 모든 3차원 충돌을 판정하지는 않는다.
2. 이전 저장값을 유지하고 고르지 않은 차를 불러오지 않도록 했다. 세 차를 오가며 운전자 20번을 불러올 때 렌더러가 추적한 지오메트리 수는 [수정 전](simulation/wardrobe-before13.json) 836개, [수정 뒤](simulation/wardrobe-after13.json) 338개였다. 텍스처도 52개에서 34개로 줄었다. 그래픽 메모리 바이트 수는 측정하지 않았다.
3. GLB로 변환 후 다시 읽은 메시 39개, 정점 137,761개, 삼각형 209,187개, 애니메이션 4초와 11개 트랙을 대조했다. 차체 재질과 계기 화면은 뷰어에 따라 차이가 난다. 바퀴·조향·와이퍼·날개를 재생할 수 있다. 윤해솔은 [별도의 GLB](ASCENT.md)에 들어 있다. 두 모델은 게임을 실행할 때 내려받지 않는다.

게임 루트에서 `npm ci`와 `npm run build` 후 로컬 Chrome을 설치한 환경에서 한 터미널에 `npm start`를 열고 다른 터미널에서 다음을 실행한다.

```sh
npm test
npm run qa -- --seolho
npm run qa -- --wardrobe
node scripts/fleet-trials.mjs --count=24 --out=.tools/three-cars.json
npm run qa -- --asset
npm run qa -- --asset --coupe
npm run release
```

두 모델이 있으면 `Nightline-models.zip`에 `models/Haesol-Ascent.glb`와 `models/Seolho-S.glb`를 함께 담는다.

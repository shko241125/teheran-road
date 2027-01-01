# 심야선 차량 제작 기록

## 46판 · 열 가지 탈것

[차고 열기](https://shko241125.github.io/teheran-road/play/?studio=garage) · [실제 게임 화면 22장](https://shko241125.github.io/teheran-road/#build-46)

G 또는 일시정지 메뉴의 차고를 선택한다. 화살표로 탈것을 바꾸고 다섯 가지 도장 중 하나를 선택할 수 있다. 휠 화면에서 바퀴를 살펴보고 핸들 화면에서 좌우로 끌어 조향한다. 키보드에서는 A와 D로 돌리고 S로 가운데에 맞춘다. V로 운전석과 외부 시점을 전환한다. 모바일에서는 상단 카메라 버튼을 사용한다.

| 차고 바로가기 | 원본 | 차종 | 전장 | 축간거리 | 타이어 반지름 |
|---|---|---|---:|---:|---:|
| [해태 GT](https://shko241125.github.io/teheran-road/play/?studio=garage&ride=gt) | sport.glb | 스포츠카 | 4.58 m | 2.62 m | 352 mm |
| [모아 R](https://shko241125.github.io/teheran-road/play/?studio=garage&ride=moa) | hatch.glb | 소형 해치백 | 4.08 m | 2.55 m | 325 mm |
| [설호 S](https://shko241125.github.io/teheran-road/play/?studio=garage&ride=seolho) | sedan.glb | 세단 | 4.88 m | 2.90 m | 350 mm |
| [서울 택시](https://shko241125.github.io/teheran-road/play/?studio=garage&ride=taxi) | taxi.glb | 택시 | 4.88 m | 2.90 m | 350 mm |
| [도심 SUV](https://shko241125.github.io/teheran-road/play/?studio=garage&ride=suv) | suv.glb | SUV | 4.76 m | 2.75 m | 368 mm |
| [승합차](https://shko241125.github.io/teheran-road/play/?studio=garage&ride=van) | van.glb | 승합차 | 5.25 m | 3.15 m | 352 mm |
| [배송 트럭](https://shko241125.github.io/teheran-road/play/?studio=garage&ride=truck) | truck.glb | 트럭 | 5.22 m | 2.75 m | 345 mm |
| [시내버스](https://shko241125.github.io/teheran-road/play/?studio=garage&ride=bus) | bus.glb | 버스 | 11.57 m | 6.00 m | 485 mm |
| [순찰차](https://shko241125.github.io/teheran-road/play/?studio=garage&ride=patrol) | patrol.glb | 순찰차 | 4.88 m | 2.90 m | 350 mm |
| [배달 스쿠터](https://shko241125.github.io/teheran-road/play/?studio=garage&ride=scooter) | scooter.glb | 스쿠터 | 1.98 m | 1.31 m | 245 mm |

사용자가 제공한 모델의 README_KO.txt와 장면·노드 이름을 대조했다. 원본에 두 번째 쿠페가 없어 설호 S 선택 칸은 세단으로 전환했다. 기존 차량 세 대를 골랐던 기록과 초대 링크의 키는 그대로 유지된다. 모델은 모두 가상 디자인이다. 가속·최고속도·제동은 게임 설정이며 실제 차의 사양을 뜻하지 않는다.

[차량별 좌표](../src/vehicle-fit.js)는 원본 차체의 미터 단위를 쓴다. 원본 장면에 적용한 반 바퀴 회전을 제외하고 차체의 로컬 전방인 −Z를 그대로 쓴다. 왼쪽 림은 장착 방향을 유지하고 회전축 위에 조향축을 분리했다. 주행한 거리와 곡률로 각 바퀴의 굴림각과 안팎 조향각을 계산한다. 정지, 후진, 차량 변경, 순간 이동 시 회전이 튀지 않게 했다. 스쿠터는 안장에 앉은 원본 동작과 발판을 사용한다.

## 이전 판의 조작과 비교

[차고에서 핸들 돌리기](HELM.md)에서 33판의 손가락과 소매 위치, 계기판, 조향 동작을 확인할 수 있다.

주행 중 V를 누르면 [운전석](screens/gt-driver.jpg)에 앉는다. 한번 더 눌러 기본 시점으로 돌아간다. C 또는 화면 위 카메라 버튼으로 기본, 넓게, 낮게, 운전석 순으로 바꾼다. 도보에서는 세 가지 시점을 쓴다. 옆을 보려면 화면을 끈다. 차고는 G로 열고 모바일에서는 일시정지 메뉴에서 연다. 실내 시점에서 드래그하면 조수석 쪽도 볼 수 있다.

|차종|앞모습|옆모습|휠|실내|뒷모습|심야 소나기|
|---|---|---|---|---|---|---|
|[해태 GT](HAETAE.md)|[사선](screens/gt19-depot-nose.jpg)|[측면](screens/gt19-depot-side.jpg)|[분기 스포크](screens/gt-wheel.jpg)|[낮은 시트](screens/gt-cabin.jpg)|[일체형 등](screens/gt19-depot-tail.jpg)|[좌회전](screens/gt19-rain.jpg)|
|모아 R|[사선](screens/moa-nose.jpg)|[측면](screens/moa-side.jpg)|[회전 날개](screens/moa-wheel.jpg)|[높은 시트](screens/moa-cabin.jpg)|[분할 등](screens/moa-tail.jpg)|[좌회전](screens/moa-rain.jpg)|

## 관찰과 적용

[포르쉐의 차체 설명](https://newsroom.porsche.com/en/products/taycan/exterior-design-18551.html)과 [제네시스의 콘셉트 디자인](https://www.genesis.com/worldwide/en/models/concept-car/genesis-x-gran-berlinetta-x-gran-racer-concept.html)에서 앞바퀴 위 펜더와 후방으로 이어지는 단면 변화를 살폈다. [쿠페](https://www.turbosquid.com/3d-models/generic-sports-car-3d-model-1958629), [스포츠카](https://www.turbosquid.com/3d-models/nissan-gtr-r35-nismo-2022-3d-2015883), [후면 렌더](https://www.turbosquid.com/3d-models/ford-mustang-gtd-performance-pack-2025-3d-2344013) 공개 예시에서는 림 깊이와 그릴, 차체 아래 명암을 살폈다. 해태 GT에는 낮은 전면, 세 개씩 배치한 프로젝터와 안쪽에서 꺾이는 주간등, 5쌍의 스포크, 양쪽 2개의 배기구와 가변 날개를 직접 그렸다. 날개는 초속 23m부터 펴지고 35m에서 최대 위치로 향한다.

[기아 모닝 사진과 사양](https://www.kia.com/kr/vehicles/morning/features)에서 짧은 보닛, 측면 유리와 도어의 상대적인 크기, 계기판 배치를 확인했다. [소형 전기차의 지붕과 루프랙 사진](https://www.kingautos.net/364682)에서 받침이 붙는 위치를 살폈다. 모아 R의 등은 양쪽 6개 호로 나눴다. 실내는 높게, 지붕에는 복구팀 무전 중계 장치를 얹었고 가속할 때 뒤 하단에 청록색 빛이 들어온다. 외부 차량 사진이나 구입 가능한 메시, 엠블럼, 도면은 게임 파일에 넣지 않았다.

[도장 재질의 층 구조](https://help.maxon.net/r3d/3dsmax/en-us/Content/html/Car%2BPaint.html)와 [차량 시각화의 재질과 광원](https://www.unrealengine.com/spotlights/top-tips-on-using-substrate-materials-for-automotive-visualization)을 살폈다. [도장 셰이더](../src/finish.js)의 투명 코팅, 잔입자와 빛띠는 차고와 거리에서 다르게 보인다. 차체에 비친 고층 건물은 위치와 광선 방향을 이용한 근사다. 사이드미러는 실제 후방 영상을 좌우로 나눠 보여 준다. 384 × 100 텍스처 한 장을 높은 설정에서 초당 최대 약 15회, 중간에서 약 10회 갱신한다. 낮은 설정이나 거울이 화면 밖에 있는 세로 시점에서는 고정 재질을 쓴다.

## 구현과 재현

- [차체](../src/chassis.js)는 두 자동차의 길이 방향에 각각 다른 단면을 놓고 너비와 높이를 보간한다. 바퀴에 맞춰 곡면을 자르고 [휠](../src/running-gear.js)은 회전축과 조향축을 나눈다. 브레이크 캘리퍼는 전륜과 함께 꺾이지만 바퀴와 함께 구르지 않는다. 실제 차량의 동역학은 단순화했다. 시각적 차체 기울기는 감쇠와 이동 범위를 적용하고 게임의 정해진 조작 특성을 유지한다.
- [유리](../src/greenhouse.js)에 와이퍼와 열선을 붙였다. 비가 올 때 와이퍼가 지난 각도에 맞춰 물방울 강조를 줄인다. 화면 효과를 줄이면 와이퍼가 멈춘다. [계기판](../src/cockpit.js)은 속도와 주행 방향, 충전 수치를 표시한다. 센터 화면은 기존 게임 지도에서 해당 도로를 잘라 그리며 현재 위치와 목표 직선거리를 표시한다. 경로 안내는 원래 지도를 사용한다.
- 첫 주행 시험에서 핸들이 숫자를 가렸다. 화면을 앞쪽으로 옮기고 핸들을 낮췄다. 급회전 시 소매 끝이 화면을 막아 [어깨, 팔꿈치, 손목의 연결](../src/sleeves.js)을 다시 풀었다. 소매는 핸들을 잡은 손과 좌석 쪽 어깨 사이에 유지한다. 이 동작은 운전석에서만 보인다.
- [기하 검사](../tests/chassis.test.mjs)는 양쪽 최대 조향을 포함한 7단계와 제동 유무를 조합한다. 네 바퀴의 각 꼭짓점과 원호 사이 표본 최소 간격은 GT가 14.9mm, 모아가 17.2mm였다. 검사한 위치는 각각 377,720개와 359,576개다. 실제 차량의 모든 하중이나 모든 중간 프레임에 대한 보증은 아니다.
- `npm run qa -- --chassis`는 [두 차량의 조립과 유한값](simulation/chassis.json), 차고와 키보드, [터치 에뮬레이션](screens/gt-mobile-driver.jpg), 거울과 조향을 검사한다. 모아 R의 분할 램프와 보조등을 차체에 합쳐 동일 차고 측면에서 그리기 호출이 159회에서 53회로 줄었다.
- [초기 비용 측정](simulation/graphics-chassis.json)에서 여덟 장면에서 각각 110프레임을 기록했다. 1440 × 900 주행 시 GPU 시간 중앙값은 3.981ms, 운전석 4.672ms였다. Mac의 Chrome에서 실행했으며 실제 휴대폰 처리량을 측정한 수치는 아니다.

## 빌드 05 · 운전자와 실내

[GT 운전자](screens/gt-pilot.jpg) · [모아 운전자](screens/moa-pilot.jpg) · [GT 레버](screens/gt-controls.jpg) · [모아 회전식 조절기](screens/moa-controls.jpg) · [GT 후면](screens/gt-rear-detail.jpg) · [모아 후면](screens/moa-rear-detail.jpg)

[현대차의 후면 설계 설명](https://www1.hyundai.com/eu/en/models/ioniq5-n/design.html), [포르쉐의 차체 디자인](https://newsroom.porsche.com/christophorus/en/2019/392/taycan-design-exterior-e-mobility.html), [Epic의 자동차 재질 기술 자료](https://dev.epicgames.com/documentation/unreal-engine/automotive-materials-pack-in-unreal-engine?lang=en-US)를 검토했다. 공개 사진과 3D 렌더에서 얇은 발광부와 이를 감싸는 어두운 외곽, 반사판과 후면 범퍼의 높이 차이를 관찰했다. 외부 메시·상표·사진은 게임에 넣지 않았다.

- [운전 자세](../src/occupant.js)는 해솔의 얼굴과 소매, 반사띠를 쓰고 손목이 핸들을 따라 움직일 때 양팔의 길이에 맞춰 팔꿈치 위치를 구한다. 안전띠는 왼쪽 어깨 위를 지나는 곡면이다. 차고의 운전자 탭은 유리 반사를 낮춰 조향 자세가 보이게 했다. 주행 외부 시점에서는 간단한 형태의 모델을 사용하고, 1인칭 시점은 머리와 몸통을 숨긴다. 승하차 자체는 즉시 전환한다.
- [콘솔](../src/console.js)의 변속기, 공조 다이얼, 문 손잡이와 스위치, 발판과 페달은 관찰용 부품이다. 화면을 터치해 직접 변속하는 기능은 없다. [방향지시등](../src/light-bars.js)은 16개 또는 24개 발광부를 하나의 버퍼로 묶고 조향 방향에 맞춰 차례로 켠다. 동작 효과를 줄이면 동시에 켠다.
- [운전자 검사](occupant-qa.json)와 [차량 검사](chassis-qa.json)에서 하차와 재탑승, 두 차의 운전석 전환과 거울, 제동 장치, 터치와 키보드를 확인했다. [시작 측정](simulation/start-with-driver.json)에서 8Mbps를 적용한 지역 웹 실행의 초기 요청은 852KiB였다. [빌드 02의 같은 측정](simulation/start-start02.json)보다 11KiB 증가했다.

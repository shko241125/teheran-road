# 불빛을 따라

[해솔의 시선 움직이기](https://shko241125.github.io/teheran-road/play/?studio=gaze) · [37판과 38판 얼굴 비교](https://shko241125.github.io/teheran-road/#build-38) · [기본 게임](https://shko241125.github.io/teheran-road/play/)

![손끝에 있는 별빛을 좇는 윤해솔](../gallery/v38/gaze38-1400-above.jpg)

## 해솔의 사진 찍기

1. 얼굴 옆을 누르고 별을 옮긴다. 방향키와 W·A·S·D도 쓸 수 있다. 시선이 먼저 옮겨가고, 고개가 돌아오면서 눈동자가 조금씩 중앙으로 돌아온다.
2. 카메라에서 **눈빛**을 누르면 눈에 비친 작은 불빛이 보인다. 가운데를 누르거나 스페이스 또는 Home을 누르면 불빛이 사라지고 정면을 본다.
3. P로 멈추고 마침표로 1/30초씩 진행하거나, L로 ½배나 ¼배 재생을 고른다. F 또는 카메라 버튼으로 사진을 찍는다. 사진에는 조작 버튼과 별 표시가 빠지고 눈에 비친 빛은 남는다.
4. **평상시**를 눌러 얼굴을 돌려 보거나 **무전**으로 별의 이야기를 듣는다. 다른 장비를 입은 채로 시선을 옮길 수도 있다. Esc나 닫기 버튼으로 운전에 복귀한다.

## 얼굴과 목

윤해솔은 심야선 통신 복구반 소속의 창작 인물이다. 앞서 만든 [13개 얼굴 기준점과 표면](PORTRAIT.md)을 유지하며 광대 아래에서 턱으로 내려가는 곡률, 귓바퀴 안쪽 굴곡, 눈꺼풀과 홍채를 손봤다. [기존 얼굴의 집계 참고치](https://pmc.ncbi.nlm.nih.gov/articles/PMC7875215/)는 범위를 확인하는 용도로 썼다. 인물 사진에서 얼굴이나 메시를 추출하지 않았다.

- [정면](../gallery/v38/face38-front.jpg)에서 양쪽 눈꺼풀 사이 평균 개구 높이는 모델 기준 9.16→8.82㎜다. 동공 간격과 입술, 턱의 기준점은 [측정값](simulation/gaze-geometry38.json)에 함께 기록했다.
- [측면](../gallery/v38/face38-profile.jpg)과 [사선](../gallery/v38/face38-three.jpg)의 턱선을 비교했다. 얼굴 양쪽에서 높이를 12단위씩 내려가며 반폭이 줄어드는 양을 재고 이 감소량이 직전 구간보다 얼마나 작아지는지 살폈다. 한쪽 25구간의 최대 감소량 차이는 0.13976㎜에서 0.00206㎜가 됐다. 방향이 급히 꺾이는 부분을 찾기 위한 게임 모델의 지표다.
- [목의 해부 구조](https://www.ncbi.nlm.nih.gov/sites/books/NBK542313/?report=reader)와 [목빗근](https://www.ncbi.nlm.nih.gov/sites/books/NBK532881/?report=classic)을 참고해 쇄골 안쪽에서 귀 뒤로 올라가는 두 갈래 선을 만들었다. 목의 아래쪽은 옷깃에 남고 위쪽은 머리를 따라 비틀린다. 그림자는 턱 아래와 옷깃 안쪽에 더해지고, 가까워지면 피부결과 옅은 주름이 보인다.
- 머리를 상하·좌우로 움직이는 네 가지 변형에서 위치와 표면 법선을 함께 보간한다. 같은 형태를 도보, 등강복, 운전석에서 재사용하면서 움직임은 인물마다 독립적으로 계산한다. [25개 자세 검사](../tests/neck.test.mjs)에서 한 자세당 6,688개 삼각형의 방향, 고정된 옷깃과 최대 변위를 확인한다. 머리와 옷깃의 모든 접촉을 계산하는 근육 시뮬레이션은 포함하지 않는다.

## 움직임과 눈의 반사광

시선을 바꿀 때 [눈과 머리가 협응하는 과정](https://pmc.ncbi.nlm.nih.gov/articles/PMC2605952/)과 [상황에 따른 차이](https://pmc.ncbi.nlm.nih.gov/articles/PMC4461827/)를 참고했다. 반응 속도와 각도는 작은 화면에서 움직임이 읽히도록 게임에 맞춰 정했다.

[시선 제어](../src/look-at.js)는 눈과 고개가 서로 다른 속도로 따라오는 두 식을 같은 시간 간격에 맞춰 계산한다. 오른쪽 위 끝을 선택했을 때 처음 1/30초에 수평 시선 입력은 크기 0.615에 도달한다. 그때 고개 회전은 약 1.57도이고 0.1초에는 약 7.92도다. 초당 24·30·48·60·90·120·144프레임에서 같은 시각의 제어 값을 대조했다.

눈을 크게 돌리면 눈꺼풀의 가장자리도 함께 움직이고, 빛이 각막에 들어올 때 동공이 조금 작아진다. 별이 움직이지 않으면 큰 곁눈질만 멈춘다. 미세한 시선 변화와 깜빡임은 유지한다. [8개 화면 기록](simulation/gaze38.json)에는 누르기, 끌기, 가운데 복귀, 정지 및 한 프레임 진행, 사진 크기, 등강복과 무전 전환, 운전 복귀가 들어 있다. 휴대폰은 Chrome에서 터치와 화면 크기를 모사했다.

## 게임과 3D 파일

[등강복 모델](screens/gaze38-asset.jpg)은 보행·달리기·무전의 목 움직임을 네 가지 [glTF 변형 대상](https://github.com/KhronosGroup/glTF-Tutorials/blob/main/gltfTutorial/gltfTutorial_017_SimpleMorphTarget.md)으로 기록했다. [다시 불러온 결과](simulation/ascent38-asset.json)는 메시 61개, 정점 290,292개, 삼각형 519,986개, 변형 14개, 스킨 7개로 내보내기 전과 같다. 검증기에서 오류와 경고 0건, 정보 3건이었다. 23,242,728바이트 GLB는 [별도 전시실](STUDIO.md)에 쓰며 게임을 열 때 내려받지 않는다. 손끝의 별과 실시간 반사광, 동공과 눈꺼풀은 웹 게임 전용이다.

## 재현하기

`npm run build` 후 `npm run start`를 실행해 로컬 서버를 연다. 다른 터미널에서 아래 순서대로 실행한다. 이전 판과 비교할 때는 `.tools/prior37`에 5935865의 src와 play를 둔다. 이전 판 없이 현재 값만 보려면 첫 명령에서 `--baseline`을 빼고 이전 화면 촬영을 건너뛴다.

```sh
node scripts/gaze-study.mjs --baseline=.tools/prior37 --report
node --test tests/neck.test.mjs tests/head.test.mjs
npm run qa -- --headStudy --prior37 --tag=before38
npm run qa -- --figureCheck --tag=face38
npm run build
npm run qa -- --gaze --tag=gaze38
npm run qa -- --actingCheck --quick
npm run qa -- --studio
```

[이전 12장](simulation/before38.json)과 [새 12장](simulation/face38.json)은 렌더링 전 시간을 고정하고 같은 카메라 설정을 사용한다. 실제 입력에 따라 움직이는 화면은 별도로 측정한다.

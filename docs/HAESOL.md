# 테헤란로 심야선 · 윤해솔

서울의 심야 셔틀을 따라가며 통신을 복구하는 29세 현장 기사다. 동생의 목소리를 놓치지 않으려 늘 한쪽에 무전 이어셋을 차고 다닌다. 야간 식별용 주황색 재킷, 은색 반사띠 두 줄과 219번 배낭이 뒤에서 알아보기 쉬운 표지다. 실제 인물의 얼굴과 특정 영화나 게임의 원본 에셋을 사용하지 않았다.

| 게임 안에서 확인하는 곳 | 실제 렌더링 |
|---|---|
| 일시정지 → 윤해솔 → 카메라 | [얼굴](screens/haesol-face.jpg) · [옆모습](screens/haesol-side.jpg) · [전신](screens/haesol-outfit.jpg) |
| 장비를 바꾸고 적용 | [현장 헬멧](screens/haesol-helmet.jpg) · [무전 이어셋](screens/haesol-touch.jpg) |
| 걷기와 달리기 | [배낭과 작업화](screens/haesol-run.jpg) · [어깨너머 시점](screens/haesol-shoulder.jpg) |
| 선릉역 중계기 | [수신 주파수 조율](screens/field-tune.jpg) · [경로 선택](screens/field-choice.jpg) · [휴대폰 세로 화면](screens/field-listen.jpg) |

## 참고 범위

액션 인물의 장비 배치와 자세를 조사하기 위해 [Andy Park의 영화 의상 설계 자료](https://andyparkart.artstation.com/projects/zOlyOQ)와 [Crystal Dynamics의 의상 안내](https://www.tombraider.com/news/cosplay/cosplay-guides-legend-and-underworld)를 살펴봤다. 옷의 절개선, 실루엣, 도구를 손으로 집기 쉬운 위치처럼 여러 작품에 공통인 설계 기준을 참고했다. 피부와 눈, 머리카락을 각각 다르게 처리하는 방향은 [Epic Games의 실시간 인물 기술 자료](https://dev.epicgames.com/documentation/en-us/unreal-engine/digital-humans?application_version=4.27)를 검토했다.

## 직접 제작한 입체 모델

- 얼굴과 장비의 색상 기준은 이 프로젝트를 위해 ImageGen으로 생성한 [가상 인물의 정면 원화](../src/haesol-face.jpg)와 [작업복의 앞뒤 원화](../src/haesol-gear.jpg)다. 이 JPEG 두 장을 모델의 표면 색에 활용한다. 기하 구조, 재질, 관절과 동작은 Three.js 코드로 만들었다.
- [얼굴](../src/face.js)은 21개 높이 단면 사이를 보간한다. 코와 인중, 입술, 눈두덩과 광대를 따로 솟게 하고 눈꺼풀을 곡면으로 움직인다. 얼굴 측면은 정면의 피부색을 보간하므로 사진 스캔 수준의 피부나 안구 표현과 차이가 있다.
- [머리와 장비](../src/headgear.js)는 가닥마다 곡선을 따라 굵기를 바꾸고 머리를 돌릴 때 묶은 부분이 지연되어 따라오게 한다. 보호판, 턱끈, 이어셋과 마이크는 독립된 입체 부품이다. 헬멧은 보호판을 올린 형태로 고정되어 있다.
- [작업복](../src/workwear.js)은 몸통·팔·다리의 앞뒤 깊이를 단면별로 정하고 천의 굴곡을 만든다. 표면 좌표는 앞뒤 원화의 재단 위치에 대응시킨다. 관절 사이의 소매가 벌어지는 문제는 손목 시보리를 연장해 수정했다. 장갑과 작업화 끈, 무전 케이블, 배낭과 벨트를 별도로 모델링했다.
- [보행](../src/stride.js)은 발이 지면에 닿는 구간과 다시 들어 올리는 구간을 나눠 발목 목표를 구하고 허벅지와 정강이의 각도를 계산한다. [인물](../src/haesol.js)이 골반을 돌릴 때는 발의 방향을 보정한다. [선릉역](../src/field.js)에서는 조작판과 귀 위치를 향해 어깨와 팔꿈치를 푼다. 배경 대화 인물의 무전 초상화는 기존 일러스트를 유지했다.

## 검증

1. `node scripts/stride.mjs docs/simulation/stride.json`은 걷기 2.35m/s, 달리기 6.35m/s의 한 주기를 양발 9,600개 시점에서 검사한다. 첫 계산에서 보행 중 발끝이 평지 아래로 약 6.7mm 내려가고 달리기 접지 중 최대 16.6mm 떴다. 골반 높이와 발끝 각도, 다리가 닿을 수 있는 거리를 고쳤다. [수정 후 계산](simulation/stride.json)
2. `npm run qa -- --operator`는 PC 키보드, 모바일 세로 및 가로 터치, 카메라 회전, 장비 적용과 취소를 확인한다. Chrome에서 양쪽 작업화의 정점을 직접 변환해 720개 자세를 검사한다. 접지 중 지면 높이 차이와 발목의 전후 이동 오차가 0.01mm 반올림 기준 0이었다. 평지에서 일정 속도로 측정한 결과다. 급회전, 보도 경계, 가속과 감속 중에는 차이가 날 수 있다. [실제 메시 측정](simulation/boots-latest.json)
3. 초기에 차고 회전 각도를 빼지 않고 발목과 전방 거리를 비교했다. 측정을 인물 로컬 좌표로 고치고 밑창의 지면 높이는 월드 좌표로 유지했다. 발목 회전 보정과 별도 수정이다.

## 얼굴 확대와 표정 연기

[정면](screens/portrait-front.jpg) · [눈 감기](screens/portrait-blink.jpg) · [집중](screens/portrait-brow.jpg) · [무전 답변](screens/portrait-reply.jpg) · [귓바퀴와 머리](screens/portrait-ear.jpg)

- 얼굴 자체는 정점 36,445개와 삼각형 72,128개다. 눈꺼풀, 눈썹, 귀와 머리카락은 별도 메시다. [검사 원본](simulation/portrait.json)
- 피부에는 광대·코·이마·입술에 다른 반사와 미세한 요철을 줬다. [피부 재질](../src/dermis.js)에서 움직임 전 좌표로 계산하므로 표정에 따라 피부결이 따로 떠다니지 않는다. 조명 아래 연부조직의 색을 근사한다. 피부 속 빛의 전달을 광선으로 계산하지는 않는다.
- 눈 주위 그늘과 수분 반사의 분리는 [Reallusion의 눈물막 설명](https://manual.reallusion.com/character-creator-4/content/enu/4.0/15_digital_human_shader/eyes/Digital-Human-Tearline-Shader.htm)을 참고했다. 시선과 카메라 방향에 따라 홍채와 반사가 달라진다. 위아래 눈꺼풀, 속눈썹과 안구 앞면이 눈 주변의 같은 곡선을 공유한다.
- 관자놀이에 나타나던 삼각형을 고치려고 [머리카락](../src/coiffure.js)을 얼굴과 같은 곡면에서 시작하도록 교체했다. [귓바퀴](../src/pinna.js)는 외곽과 안쪽 능선을 구분했다. 귀 뒤, 목 안쪽과 턱선은 여전히 손으로 조형한 근사 모델이다.
- 집중과 안도, 숨을 들이쉬며 입을 여는 동작의 정점과 표면 방향을 따로 계산해 섞는다. 대답 장면은 자막의 길이에 맞춘 수동 연기다. [삼성역 통화](screens/echo-answer.jpg)

## 움직임과 도약

[차고 도약](screens/leap-preview.jpg) · [빗길](screens/leap-street.jpg) · [회전](screens/leap-turn.jpg) · [세 손가락 터치](screens/leap-mobile.jpg)

[Naughty Dog의 GDC 발표 소개](https://www.gdcvault.com/play/1012451/Animation-and-Player-Control-in)에서 몸의 부분 동작을 조합하는 방식을 검토했다. [Epic의 보폭과 방향 조정 자료](https://dev.epicgames.com/documentation/en-us/unreal-engine/pose-warping-in-unreal-engine)와 [동작을 직접 확인한 개발진 인터뷰](https://blog.playstation.com/?p=370798)도 살펴봤다. 외부 관절 데이터나 모션 클립을 쓰지 않았다. 실제 속도·각속도·가속도에 따라 [중심 이동](../src/balance.js), 보폭과 팔의 회전을 정한다.

도약은 60Hz 고정 시뮬레이션에서 7틱째에 이륙하고 36틱 후 착지한다. 점프 중에는 수평 속도를 유지하고 중력 가속도를 9.81m/s²로 둔다. 준비 동작과 착지 완충, 앞 무릎을 접는 순서는 [도약 단계](../src/leap.js)에 있다. 차와 건물을 뚫고 갈 수 없고, 공중에서는 승차하지 못한다.

1. `npm run qa -- --portrait`로 실제 셰이더를 열고 눈을 완전히 감은 순간과 세 가지 얼굴 변형을 확인한다.
2. `npm run qa -- --stride`로 키보드와 Chrome 터치 에뮬레이션에서 도약, 정지, 발소리, 타이어 소리와 비를 확인한다. 별도 240프레임 동작에서 신발 메시의 최저점을 확인한다. 주행하던 차에 막힌 첫 시험에서는 정지 도약이 됐다. 방향을 되돌린 후 다시 달리고 최고점에서 전진 속도 6.35m/s를 확인하도록 바꿨다. [프레임별 원자료](simulation/movement.json)
3. `node --test tests/foot-control.test.mjs`로 4가지 렌더링 속도에서 3,744개 다리 자세를 검사하고 Rust/Wasm과 JS의 입력 일치, 착지음이 한 번 재생되는지와 연속 입력 억제를 확인한다. 실제 휴대폰의 손가락 간격, 지연 시간이나 지속 성능은 별도 시험 대상이다.

## 빌드 03에서 달라진 얼굴

차고에서 ‘무전 이어셋’을 고르고 ‘눈빛’을 선택하면 [각막과 눈꺼풀](screens/portrait-gaze.jpg)을 가까이 볼 수 있다. [Epic의 눈 재질 설명](https://dev.epicgames.com/documentation/metahuman/eye-material-tools?lang=en-US)에서 홍채와 동공, 눈물막을 구분하는 원리를 참고했다. [각막 셰이더](../src/cornea.js)는 직접 작성했다. 눈꺼풀이 덮는 만큼 각막에 그림자가 생기고, 시선과 반사점은 각각 다른 거리만큼 이동한다. 동공은 헬멧, 야간 상태와 미세 운동에 반응한다. [눈꺼풀과 시선 계산](../src/eye-motion.js)은 24~120Hz의 모의 프레임에서 검사했다.

[무전](screens/portrait-radio.jpg)은 듣는 틈을 둔 무음 표정 미리보기다. 손으로 정한 일곱 구간에 맞춰 턱과 입술이 움직인다. [안도](screens/portrait-reply.jpg)에서는 입꼬리를 양쪽에서 조금 다르게 당기고 광대와 코 옆의 접힘을 표현한다. [옆얼굴](screens/portrait-ear.jpg)은 귀 안쪽의 굴곡과 관자놀이 잔머리, 턱과 목 사이 그늘을 보강했다. [브라우저 검사 결과](portrait-qa.json)

## 빌드 04에서 달라진 보행

[회피 시작](screens/dodge-preview.jpg) · [체중을 받는 발](screens/dodge-plant.jpg) · [실제 거리](screens/dodge-street.jpg) · [터치](screens/dodge-touch.jpg)

앞서 검토한 [포즈 조정](https://dev.epicgames.com/documentation/en-us/unreal-engine/pose-warping-in-unreal-engine) 원리를 응용했다. 한 걸음을 35틱으로 나눴다. 어깨를 낮추고 앞발을 벌린 뒤 뒷발을 당겨 중심을 잡는다. 양팔은 골반과 반대 방향으로 회전한다. [이동 거리](../src/sidestep.js)는 물리 시계에서 계산하고 관절은 [각 발의 목표 위치](../src/stride.js)에 맞춰 매 프레임 다시 푼다.

빈 공간에서 한 번에 1.78m를 이동한다. 초기에 차 옆에서 몸이 계속 기울어지던 문제를 줄이기 위해 진행 방향의 28곳을 미리 검사해 보폭과 자세를 줄였다. 출발 지점에서 해태 GT 쪽으로 회피한 경우 실제 중심 이동 거리는 0.44m에서 0.25m로 줄었다. 대각선 이동의 충돌 검사는 매 틱 계속한다. 몸통 충돌과 발 높이는 따로 검사하며 손끝까지 모든 물체와 개별 충돌시키지는 않는다.

[실행 기록](simulation/dodge.json)에는 키보드, 터치 두 번, 정지·걷기·달리기·뒷걸음의 40틱별 신발 밑면 높이가 들어 있다. 지면 높이가 고정된 차고에서 수행한 검사다. [단위 검사](../tests/sidestep.test.mjs)는 차 옆에서의 제동, 점프와 중복 입력, 두 시뮬레이션의 궤적 일치를 검사한다.

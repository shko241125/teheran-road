# 삼성역에서 만나요

[초대장 만들기](https://shko241125.github.io/teheran-road/gallery/v35/pass.html) · [기본 게임](https://shko241125.github.io/teheran-road/play/) · [사진 6장](https://shko241125.github.io/teheran-road/#build-35) · [기본 QR](https://shko241125.github.io/teheran-road/gallery/invite.html)

## 친구에게 출발권 건네기

1. 차 이름과 색상표를 누르고 노을이나 소나기를 고른다. 차종을 바꿨다가 돌아오면 초대장을 편집하는 동안 선택한 색이 남는다.
2. 기기가 느린 친구에게 보낼 때는 저사양 모드를 켠다. 먼저 **바로 운전하기**에서 선택한 조건으로 운전해 볼 수 있다.
3. 채팅에는 **링크 복사**, 사진으로 보내려면 **초대장 저장**을 누른다. 옆에 있는 친구에게는 사진을 눌러 QR을 크게 보여 준다. 복사 권한이 없으면 주소가 선택되어 나타난다. 로컬 파일을 연 경우 **원본 열기**에서 사진을 따로 저장할 수 있다.

| 출발 예시 | 조합 | 사진 |
|---|---|---|
| [해태 GT](https://shko241125.github.io/teheran-road/play/?ride=gt&paint=0&weather=sunset) | 일몰 · 노을 | [기본](../gallery/v35/passes/gt-sunset-0.jpg) |
| [모아 R](https://shko241125.github.io/teheran-road/play/?ride=moa&paint=3&weather=shower&lite=1) | 연보라 · 소나기 | [저사양](../gallery/v35/passes/moa-shower-3-lite.jpg) |
| [설호 S](https://shko241125.github.io/teheran-road/play/?ride=seolho&paint=1&weather=shower) | 단풍 · 소나기 | [기본](../gallery/v35/passes/seolho-shower-1.jpg) |

**한 사람씩 각자의 기기에서 달린다.** 같은 차와 날씨를 선택해도 교통 상황과 조작 시점은 달라질 수 있다. 링크에는 차를 가리키는 영문 약자와 색상 순번, 날씨, 필요한 경우 저사양 표시만 들어간다. 초대한 사람의 이름, 위치, 점수나 저장 파일은 전송하지 않는다.

36판부터 초대장 아래 **이 차로 기록 도전**을 누르면 선택한 차로 역삼역에서 삼성역까지 달릴 수 있다. 초대장 이미지와 기본 복사 버튼은 계속 삼성역 출발용이다. 기록을 보내고 싶다면 [별보다 먼저](PACE.md)를 완주한 뒤 결과에서 **도전 링크 복사**를 누른다.

## 약속한 차로 출발하기

- [초대 조건 해석](../src/ride.js)과 [미리 만드는 차량](../src/vehicle-cache.js)은 같은 차종 목록을 쓴다. 잘못되거나 중복된 차종은 무시한다. 범위를 벗어난 색은 적용하지 않는다. 차체와 물리 설정은 함께 바뀐다.
- 초대 링크를 연 뒤 화면 움직임 같은 설정을 바꿔도 이전 차와 색상, 날씨가 개인 설정에 보존된다. 직접 차고에서 선택을 확정하거나 날씨를 바꾸면 해당 항목에 새 선택을 저장한다. 기본 주소를 다시 열면 평소 설정으로 시작한다.
- [초대장 사진](../scripts/ride-shots.mjs)은 실제 게임의 3D 장면을 1,480 × 880으로 촬영했다. [차량 사진 30장 정보](simulation/card35.json)와 [출력할 때 쓰는 그림 코드](../scripts/ride-paper.mjs)를 사용해 1,080 × 1,350 JPEG 60장을 만들었다. 저사양 초대장에도 같은 사진을 사용한다. 모드별로 주소와 안내가 다르다.
- 작은 사진으로 줄어드는 상황을 확인하려고 완성한 JPEG를 다시 열고 QR 영역을 202 × 202로 읽었다. [60장 모두](simulation/print35.json) 선택한 주소와 일치했다. 메신저가 사진을 다시 압축하거나 자르면 결과가 달라질 수 있다. 이 경우 링크를 사용한다.
- 사진이 바뀌는 동안에는 이전 사진 주소를 제거하고 확대와 저장을 잠깐 막는다. 새 사진이 늦거나 실패해도 새 링크는 즉시 복사할 수 있다. 실패하면 같은 자리에서 **초대장 다시 받기**로 한 번 더 요청할 수 있다. 게임만 연 사용자는 이 사진을 받을 필요가 없다.

[컴퓨터 화면](screens/slips35-1400-open.jpg) · [휴대폰 세로](screens/slips35-390-open.jpg) · [휴대폰 가로](screens/slips35-568-open.jpg) · [8개 화면과 선택 60건](simulation/site35.json)

## 출발 대기 시간 줄이기

[렌더링 엔진 분리](../scripts/render-module.mjs)로 Three.js에서 도형과 재질을 만드는 코드가 WebGL 드라이버보다 먼저 도착할 수 있게 했다. 두 부분은 같은 버전의 수학과 도형 코드를 한 번만 받는다. 엔진부터 요청하고 첫 스타일을 읽은 뒤에 건물과 도로를 요청한다. 이후 필요한 모듈을 불러오는 동안 차체, 주변 차량과 보행자, 지형과 도시, 화면을 먼저 준비한다.

[첫 거리](../src/first-street.js), [차량과 사람](../src/street-cast.js), [화면](../src/display.js)은 준비된 결과를 게임에 넘긴다. 데이터 도착 순서가 뒤집혀도 같은 대상을 한 번만 만든다. 준비가 늦으면 게임이 직접 생성한다. 원래 쓰던 웹 버전의 단계별 파일을 한 판 보관해 업데이트 전에 연 탭에서 나중에 내릴 수 있게 했다. 오프라인 단일 HTML에서는 같은 장면을 직접 구성한다.

[요청 순서 탐색 1 Mbps](simulation/start-phasing35.json) · [8 Mbps](simulation/start-phasingfast35.json) · [선택한 방식의 비교 그래프](https://shko241125.github.io/teheran-road/gallery/v35/pass.html#launch)
| 새로 연 방식 | 34판 | 35판 | 단축 |
|---|---:|---:|---:|
| [모바일 8 Mbps, 지연 60 ms](simulation/start-normal35.json) | 1.055초 | 0.931초 | 124 ms |
| [모바일 1 Mbps, 지연 150 ms, CPU 4배 감속](simulation/start-slow35.json) | 5.074초 | 4.271초 | 803 ms |
| 위 조건의 저사양 모드 | 4.973초 | 4.174초 | 799 ms |
| PC, 네트워크 제한 없음 | 0.521초 | 0.517초 | 4 ms |
| 한 파일로 열기 | 0.660초 | 0.657초 | 3 ms |

Chrome에서 매번 새 컨텍스트를 열고 로컬 서버의 두 판을 교대로 세 번씩 실행했다. 390 × 844 터치 화면과 1,440 × 900 PC에서 로딩 화면이 사라지는 시간을 비교한 중앙값이다. 다음 프레임까지 기다렸다가 V를 눌러 운전석으로 전환되는지도 확인했다. 실제 휴대폰의 설치 환경이나 메신저 내장 브라우저에 따라 차이가 난다. PC와 오프라인의 작은 차이는 반복 측정의 변동 범위에 있다.

모바일에서 첫 조작 전 요청의 전송량 합계는 약 433 KiB에서 439 KiB로 늘었다. 느린 연결의 두 번째 측정에서는 34판의 차체 조립이 3.569초에 시작했다. 35판은 2.728초에 차체 조립, 3.070초에 교통 준비를 시작했고 3.637초에 도시를 완성했다. 이때 게임의 주 모듈은 아직 도착 중이었다. 접속 환경에 따라 일부 준비 단계가 늦어질 수 있으므로 시간은 참고용이다.
## 눈에 보이는 차이와 주행

- [18장면에서 두 가지 준비 순서 비교](simulation/frames35.json). 차 세 대와 날씨 두 가지를 1,280 × 720, 390 × 844, 568 × 320 저사양에서 각각 시험했다. 실제 첫 WebGL 화면을 고정한 뒤 34판과 35판을 비교하고 같은 화면을 사전 조립 없이 한 번 더 비교했다. 36개 쌍에서 17,190,240픽셀 중 두 픽셀의 색상 한 채널에만 1단계 차이가 있었다. 두 건 모두 PC에서 맑은 날 모아 R을 선택한 경우다. 차량과 보행자의 인스턴스 17개 그룹도 확인했다.
- [출발 즉시 5.2초 가속](simulation/first-held35.json)에서 35판은 313프레임, 간격의 95백분위 18.3 ms, 최대 27.4 ms였다. [저속 통신과 CPU 감속](simulation/first-heldslow35.json)에서는 304프레임, 19.7 ms, 최대 36.5 ms였다. 이 주행은 조건당 한 번이다. 34판의 느린 조건에서 최대 간격은 36.3 ms였다. 첫 조작이 빨라져도 주행 도중의 긴 간격은 남아 있다.
- [서쪽 지도만 지연](simulation/queue35.json)시켜도 두 판 모두 URL로 바로 열거나 메뉴에서 들어간 유리홀 미션에서 사진을 한 장 찍고 지도를 기다릴 수 있었다. 이때 30판만 기다려야 했던 예전 검사 조건을 발견해 31판부터 적용된 동작을 반영했다. [34판을 열었던 브라우저로 35판을 다시 연 결과](simulation/warm35.json)도 기록했다. 다른 세대의 파일을 사용할 수 있는지 확인하는 별도 검사다.

## 재현

프로젝트 루트에서 Node.js와 Chrome으로 실행한다. 비교 실험에는 34판의 `play` 폴더와 `Nightline.html`을 `.tools/prior34/` 안에 준비한다. 35판 자체만 확인할 때는 이전 파일 없이도 단위 검사와 초대장 점검을 할 수 있다.

```sh
npm run build
npm test
npm run qa -- --pass --every --tag=site35
npm run qa -- --departureProof --prior34 --tag=frames35
npm run qa -- --start --versus34 --repeat=3 --tag=normal35
npm run qa -- --start --versus34 --slow --repeat=3 --tag=slow35
npm run qa -- --firstRoad --versus34 --tag=held35
npm run qa -- --firstRoad --versus34 --slow --tag=heldslow35
npm run qa -- --queue --prior34 --tag=queue35
node scripts/ride-timing.mjs
```

사진을 직접 다시 만들 때는 `npm run qa -- --rideShots --tag=card35`로 자동차를 촬영한 뒤 `npm run qa -- --ridePrint`로 QR까지 합친다. 이 작업은 갤러리에 있는 초대장 파일을 갱신한다. `npm run build`를 다시 실행하면 오프라인 웹 묶음에도 반영된다.

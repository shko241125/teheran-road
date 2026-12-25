# 테헤란로 심야선 · 38판 검증과 실행 안내

2026년 12월 25일 23시 12분 한국 시간 기준으로 공개된 37판과 로컬 38판을 정리했다. 이후 38판까지만 검증하고 배포하는 요청에 맞춰 이 문서를 갱신했다.

**[공개 게임 시작](https://shko241125.github.io/teheran-road/play/)** · [저사양](https://shko241125.github.io/teheran-road/play/?lite=1) · [공유용 QR](https://shko241125.github.io/teheran-road/gallery/invite.html) · [차와 날씨 고르기](https://shko241125.github.io/teheran-road/gallery/v35/pass.html) · [공개 갤러리](https://shko241125.github.io/teheran-road/)

## 공개판과 보관 파일

|상태|내용|위치|
|---|---|---|
|38판|해솔의 시선 조작, 턱과 귓바퀴, 각막 반사광, 목의 변형과 동작|[시선 조작](https://shko241125.github.io/teheran-road/play/?studio=gaze) · [8개 장면과 전후 비교](https://shko241125.github.io/teheran-road/#build-38)|
|38판 로컬 실행|컴퓨터에 저장된 오프라인 파일을 열거나 프로젝트에서 `npm run build`와 `npm run start`를 실행한다.|[단일 실행 파일](../Nightline.html) · [전시실과 GLB 내보내기](STUDIO.md)|
|37판|이전 공개판의 실행 시간과 갤러리 비교 기준|[5935865](https://github.com/shko241125/teheran-road/commit/5935865) · [배포 결과](https://github.com/shko241125/teheran-road/actions/runs/51796515868)|

게임 전용 `Nightline-play.zip`, 웹 전시 포함 `Nightline-web.zip`, 3D 모델 묶음 `Nightline-models.zip`, 소스 `Nightline-source.zip`은 로컬 배포 파일이다. 게임 접속에 별도 압축 파일이나 GLB 다운로드가 필요하지 않다.

## 플레이 안내

WebGL 2를 지원하는 브라우저에서 공개 게임을 연다. 컴퓨터에서는 W·S로 가속과 후진, A·D로 조향, 스페이스로 제동, E로 승하차와 복구, G로 차고, V로 운전석, Esc로 일시정지를 조작한다. 모바일은 왼쪽 원에서 방향과 속도를 조절하고 오른쪽에서 기능키를 누른다. 일시정지 메뉴의 **링크 복사**는 기본 공개 주소를 복사한다.

- [별보다 먼저](https://shko241125.github.io/teheran-road/play/?mission=pace&ride=gt&paint=0&weather=sunset)에서 역삼역부터 삼성역까지 열 개의 문을 통과한다. 주행 기록을 링크로 공유하고 각자 자기 브라우저에서 도전한다. 실시간 멀티플레이 기능은 없다.
- [유리 속의 여름](https://shko241125.github.io/teheran-road/play/?mission=summer), [물시계 정원](https://shko241125.github.io/teheran-road/play/?visit=grove), [해솔의 무전](https://shko241125.github.io/teheran-road/play/?studio=radio), [운전 자세](https://shko241125.github.io/teheran-road/play/?studio=helm)를 바로 열 수 있다.
- 38판은 게임에서 일시정지 → 윤해솔 → 시선을 선택한다. 얼굴 옆을 누르거나 방향키로 별을 옮기고, 화면 가운데나 스페이스로 정면을 본다. [눈과 목 동작 설명](GAZE.md)

![38판에서 별빛을 따라 고개를 돌리는 윤해솔](../gallery/v38/gaze38-1400-above.jpg)

## 시험 결과와 한계

- **36판과 37판의 공개 실행 시간**을 390×844 Chrome 휴대폰 모사에서 각 세 번 측정했다. [8Mbps·60ms](simulation/start-posted37.json)의 첫 조작 중앙값은 36판 1.075초에서 37판 0.943초로, [1Mbps·150ms·CPU 4배 감속](simulation/start-postedslow37.json)은 5.016초에서 4.515초로 줄었다. 재방문은 0.473→0.510초, 1.380→1.467초로 늘었다. 실제 휴대폰 기종별 결과는 확인하지 않았다.
- [36판 연속 가속](simulation/road36.json)에서 키보드 해태 GT 73.18초, 터치 모사 설호 S 72.97초로 완주했다. 두 주행 모두 게이트 10개 통과, 충돌 0회였다. 8,760프레임에서 차체·카메라·물리 좌표의 후퇴를 관측하지 못했다. 37판에서 [차량 조향](simulation/turns37.json)과 [모바일 스틱](simulation/stick37.json)을 재확인했다.
- **37판**에서 단위 검사 218개와 [전체 진행 19항목·151장면](simulation/qa37.json)을 통과했다. PC 직진과 추격, 모바일 크기 오프라인 실행을 각 150프레임씩 측정했고 평균은 세 경우 모두 60fps였다. [공개 게임과 오프라인 복사본](simulation/online37.json), [QR](simulation/invite-public37.json)과 [주소 복사](simulation/share-public37.json)도 확인했다.
- **38판**은 로컬 단위 검사 223개, [시선과 촬영 8개 화면](simulation/gaze38.json), [무전 3경로](simulation/voices38.json), [핸들](simulation/helm38.json), [3D 파일 재검사](simulation/ascent38-asset.json)와 [전시실](simulation/studio38.json)을 통과했다. 이전에 중단한 1Mbps 비교를 다시 진행했다.
- **38판 로컬 첫 조작 시간**은 390×844 Chrome 모사로 HTTP/2에서 두 버전을 번갈아 세 번씩 연 중앙값이다. [8Mbps·60ms](simulation/start-h2fast38.json)는 37판 0.946초, 38판 0.931초였다. [1Mbps·150ms·CPU 4배 감속](simulation/start-h2slow38.json)에서는 일반 4.502→4.494초, 저사양 4.341→4.363초였다. 차이가 작아 체감 개선을 단정하기 어렵다.
- [지도](MAP.md)와 [건물](ROOFS.md)은 공개 지리 자료와 게임용 추정을 함께 사용한다. 캐릭터, 세 차량, 미션과 실내는 창작했다. [조작과 출처](../README.md) · [개발 기록](PROGRESS.md)

38판의 전체 시험 항목은 [개발 기록](PROGRESS.md)의 마지막 절에서 확인할 수 있다.

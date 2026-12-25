# 해태 GT · 19판

[차고에서 돌려 보기](http://127.0.0.1:4173/?studio=haetae) · [전후 비교](http://127.0.0.1:4173/showcase/index.html#build-19) · [주행 장치와 치수](http://127.0.0.1:4173/studio/?model=haetae) · [GLB 저장](http://127.0.0.1:4173/studio/Haetae-GT.glb)

![삼성역에서 출발한 일몰색 해태 GT](screens/gt19-street-0.jpg)

## 자료와 설계

[포르쉐 718 GTS 4.0 공식 제원표](https://newsroom.porsche.com/dam/jcr%3A5d1b4e09-a439-4c4f-880c-a0faae55c450/718%20Boxster%20GTS%204.0%20and%20718%20Cayman%20GTS%204.0%20US%20technical%20specifications_.pdf)에서 쿠페 높이 1,276 mm, 폭 1,801 mm, 거울 포함 1,994 mm, 축간 거리 2,475 mm를 확인했다. [911 디자이너 인터뷰](https://newsroom.porsche.com/en/products/porsche-911-new-eighth-generation-992-timeless-machine-design-interview-peter-varga-ivo-van-hulten-16507.html)와 [718 사진](https://www.porsche.com/australia/models/718/718-models/718-cayman/)에서 앞 펜더와 뒷바퀴 주변의 볼륨이 실루엣을 어떻게 바꾸는지 살펴봤다. [스튜디오 조명 렌더](https://www.behance.net/gallery/193053067/PORSCHE-911-carrera)와 [Blender Artists의 제작 사례](https://blenderartists.org/t/porsche-911-carrera/1176309)에서 옆면과 뒤 유리에 비친 빛의 연속성을 비교했다. 참고 사진, 제작 사례의 메시와 텍스처, 상표는 게임에 포함하지 않았다.

해태는 긴 휠베이스를 가진 가상 후륜 쿠페다. 기존 운전석, 조향과 충돌 범위는 유지했다. 비교 차량의 높이 대 폭 비율은 0.708이다. 해태는 축간 거리가 더 길어 낮고 넓은 0.667로 잡았다.

|항목|게임 설계|독립 GLB 검사|
|---|---:|---:|
|외판 길이|4,740 mm|번호판과 배기구 포함 4,825 mm|
|폭|2,040 mm|거울 포함 2,281 mm|
|높이|1,360 mm|1,360 mm|
|축간 거리|2,955 mm|2,955 mm|

- [차체](../src/gt-shell.js)는 25개 단면을 자연 3차 스플라인으로 잇는다. 양끝 21 cm는 호의 각도를 기준으로 보간한다. 길이 방향의 곡률을 이어 주고, 휠 아치의 밀집된 단면이 반사를 왜곡하지 않도록 양옆의 단위 접선으로 표면 방향을 계산한다.
- [지붕과 창](../src/gt-sections.js)은 16개 단면으로 앞유리, 천장과 뒷유리의 기울기를 연결한다. [와이퍼와 미러](../src/gt-glass.js), 버킷 시트, 실시간 계기판과 운전자 시점을 유지한다.
- [전면](../src/gt-nose.js)은 펜더의 곡면을 따라 프로젝터 렌즈와 반원형 주간주행등을 배치한다. [후면](../src/gt-tail.js)은 모서리를 감싸는 제동등과 순차 방향지시등, 타원형 배기구, 가동식 스포일러로 구성했다. 19~31 m/s에서 최대 11 cm 올라간다. 동작 줄이기를 켜면 접힌 상태를 유지한다.
- [실제 노면](screens/gt19-street-4.jpg), [고속 전개 자세](screens/gt19-lip.jpg), [야간](screens/gt19-street-2.jpg), [비 내리는 운전석](screens/gt19-rain.jpg), [도색 비교](screens/gt19-midnight.jpg)를 웹 게임의 렌더러로 촬영했다. 전개 자세는 전시용으로 가동 범위 끝에 맞춘 것이다.

## 직접 측정한 비용

[차체 조립 실험](../scripts/coach-profile.mjs)은 매회 새 Chromium 문서에서 해당 차 한 대를 만드는 CPU 시간만 재고 5회의 중앙값을 낸다. 렌더 호출 전, 화면에 보이도록 설정된 삼각형 수를 기록했다.

|판본|삼각형|그리기 대상 메시|조립 시간|
|---|---:|---:|---:|
|[18판](simulation/coach-initial18.json)|192,681|45|88.4 ms|
|[유선형 초안](simulation/coach-gt19a.json)|234,427|45|125.4 ms|
|[19판](simulation/coach-final19.json)|234,427|45|84.3 ms|

각 부품을 복제하고 변환한 뒤 다시 합치던 단계를 [배열 한 번 할당](../src/mesh-buffers.js)으로 줄였다. 좌표가 이미 맞는 큰 패널은 배열 단위로 복사한다. 같은 차체 단면은 모델 제작 중에만 재사용한다. 이 실험에서 마지막 합치기 시간은 초안 26.4 ms에서 2.9 ms가 됐다.

[초안 로딩](simulation/start-normal19.json)에서 8 Mbps 모바일 모의 환경의 첫 조작 가능 시각은 18판 1.230초, 초안 1.280초였다. [최종 비교](simulation/start-final19.json)는 같은 조건에서 순서를 번갈아 각 세 번씩 재측정한 중앙값이다. 데스크톱 Chrome을 사용했으며 실제 휴대폰에서는 달라질 수 있다.

|환경|18판|19판|
|---|---:|---:|
|휴대폰 모의 환경|1.240초|1.237초|
|데스크톱|0.640초|0.628초|
|단일 HTML|0.713초|0.714초|

[1 Mbps와 150 ms 지연, CPU 4배 제한 실험](simulation/start-slow19.json)에서 일반 모드의 중앙값은 18판 5.985초, 19판 5.988초였다. 가벼운 모드도 5.795초와 5.803초로 비슷했다. 느린 연결에서는 아직 대기 시간이 길다.

## 파일과 검증

전시실은 선택한 모델의 GLB를 읽는다. 게임 본편은 코드로 차를 만들고 GLB를 받지 않는다. [내보내기 기록](simulation/haetae-asset.json)에 5,004,956바이트, 메시 43개, 삼각형 234,379개, 애니메이션 트랙 11개, 내장 그림 5개를 기록했다. Khronos 검사에서 오류와 경고는 각 0개, 정보 항목은 5개였다. 동적 계기판과 도로 반사, 빗방울, 운전자, 부스트 효과는 게임에서 확인한다.

[차체 검사](simulation/chassis19.json) · [고정 카메라](simulation/gt19.json) · [웹과 단일 파일 전시실](simulation/studio19.json) · [전시실 사용법](STUDIO.md)

```sh
npm test
npm run qa -- --gt
npm run qa -- --chassis
npm run qa -- --coach --tag=current
npm run qa -- --asset --haetae
npm run studio
npm run qa -- --studio
```

로컬에서 18판과 다시 비교하려면 해당 버전의 `play`, `Nightline.html`을 `.tools/prior18/` 아래에 준비하고 `npm run qa -- --start --versus18 --repeat=3 --tag=check19`를 실행한다.

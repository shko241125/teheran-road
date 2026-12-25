# 테헤란로 건물과 광장

[빌드 06에서 비교](https://shko241125.github.io/teheran-road/#build-06) · [자료 내려받기](../data/details.json)

지도 좌표에 맞춰 16개 건물의 외벽과 단면을 다시 만들었다. 이름이 없는 건물은 게임에서 가까운 역 이름으로 구분했다. 화면의 재질과 야간 조명은 직접 작성한 표현이다. 답사를 하거나 실제 측량 오차를 검증한 결과는 아니다.

| 구간 | 참고한 공개 자료 | 게임 안에서의 해석 |
|---|---|---|
| [무역센터](screens/landmark-samseong.jpg) | [트레이드타워 안내](https://www.wtcseoul.com/office/office01.php) · [파르나스타워 건축도시정책정보센터](https://www.aurum.re.kr/Bits/BuildingDoc.aspx?mm=4&num=7011&ss=1) | 트레이드타워에 지도상의 16개 부분과 높이를 적용했다. 파르나스타워는 별도 모서리 면과 183.48m 마감부를 두었다. 호텔은 상층 단면과 저층부를 분리했다. |
| [아티움](screens/landmark-atrium.jpg) | [WTC Seoul 옥외광고물 자유표시구역](https://wtcseoul.com/office/office10.php) | 공개 규모 80.9×20.1m를 기준으로 코너 양면을 이어 좌표를 정했다. 화면의 신호와 물결은 새로 만든 셰이더다. 실제 광고를 담지 않았다. |
| [포스코센터](screens/landmark-posco.jpg) | [포스코센터 건축 자료](https://www.aurum.re.kr/Bits/BuildingDoc.aspx?num=131&page=1&tb=A) | 지도 높이가 다른 두 동을 두고 건물 사이에 철골과 유리 홀을 구성했다. 저층 홀과 지붕 부재 위치는 사진을 보고 추정했다. |
| [선릉역](screens/landmark-seolleung.jpg) · [센터필드](screens/landmark-centerfield.jpg) | [서울연구원 테헤란로 사진](https://data.si.re.kr/photo/06a07511db22000) · [강남구 사진 아카이브](https://www.gangnam.go.kr/board/photoarchives/6092/view.do?mid=pressroom03) | 주변 건물의 간격과 입면을 비교했다. 교차로 근처의 석재 건물과 센터필드 두 동의 유리·금속 패널 간격을 달리했다. |
| [GS타워](screens/landmark-gs.jpg) · [강남파이낸스센터](screens/landmark-gfc.jpg) | [GS타워 설계 설명](https://www.cja.co.kr/ko-kr/projects/gs-tower) · [GFC 건물 안내](https://gfckorea.co.kr/intro/intro2018.asp) | 지도의 외곽선 위에서 GS타워 윗부분이 좁아지게 했다. GFC는 지도의 204m 위에 2m 설비층을 더했다. |

## 원자료와 재현 방법

위치의 기준은 [© OpenStreetMap 기여자](https://www.openstreetmap.org/copyright)의 Geofabrik 대한민국 2026년 12월 23일 자료다. [공개 태그 추출 코드](../scripts/details.py)는 건물 부분 33건, 건물 부가 정보 535건, 거리 시설 422건, 보행 관련 선형 165건을 남겼다. 건물 재료 태그는 5건, 시작 연도는 533건이라 가공할 때 구분했다. 연대가 있는 일반 건물은 창틀과 외장 비율에 연대를 반영했다. 연대에서 유추한 마감재와 높이는 추정치다. 저장된 자료에는 아직 모델로 만들지 않은 지점도 포함된다.

```sh
python3 scripts/details.py south-korea-261223.osm.pbf data/details.json
npm run build
npm test
npm start
```

Python의 osmium 패키지가 필요하다. 다른 터미널에서 `npm run qa -- --landmarks`로 12개 시점을 다시 촬영할 수 있다. 게임과 같은 장면에서 카메라와 날씨를 맞춘다. 사진과 외부 3D 모델을 게임에 삽입하지 않았다. [형상](../src/tower-plan.js) · [렌더러](../src/landmarks.js) · [검사](../tests/landmarks.test.mjs)

거리 구역별로 지붕·창문·전광판을 묶는다. 도로의 기존 충돌 판정은 유지한다. 상부 단면의 후퇴, 로비, 전광판과 캐노피는 시각 요소다. 유리의 하늘과 주변 건물 반사는 시선 방향을 이용한 근사이며 젖은 노면의 반사는 게임 장면을 사용한다. 단전 임무에서는 조명과 매체가 구역의 전력 상태를 따른다.

## 보행자 눈높이에서 본 거리

[빌드 07에서 비교](https://shko241125.github.io/teheran-road/#build-07) · [선릉역 9번 출구](screens/landmark-subway.jpg) · [소나기](screens/landmark-rain-walk.jpg)

[서울시 보도공사 지침](https://news.seoul.go.kr/traffic/archives/505042?listPage=8)과 [강남구 테헤란로 거리 사진](https://www.gangnam.go.kr/board/B_000031/1074999/view.do?mid=ID01)을 참고해 보도 줄눈과 경고 블록, 가로수 보호판, 유리 난간을 직접 만들었다. [서울교통공사 역사별 세부 정보](https://www.data.go.kr/data/15107020/fileData.do)에 맞춰 2호선 삼성 219, 선릉 220, 역삼 221을 출구 번호와 별도 색으로 표기했다. 정류장에 등장하는 심야 셔틀 노선과 상점은 허구다. 실제 길 안내에는 사용할 수 없다.

- 지도 선형 165개 중 고가 연결로 6개를 제외했다. [지상 보행로 등 142개와 자전거길 17개](../src/ground.js)는 도로보다 먼저 한 장의 텍스처에 그린다. 지도상 계단도 평면 통로로 표현한다. 실측 폭이 없는 길에는 종류별 표준 폭을 적용했다.
- 26개 지하철 출구는 가용 공간에 맞춰 캐노피나 기둥 안내판으로 표현한다. 출구 안으로 내려갈 수 없다. 도로 폭과 건물, 임무 동선을 검사해 [지도 기반 이면도로 가로등 77개](../src/transit-layout.js)를 배치했다. 밀집한 시설은 생략하거나 도로 가장자리로 이동했다. 대로변 가로등과 가로수는 게임용 간격으로 별도 배치했다.
- [가로수](../src/canopy.js)는 근거리에서 1,288삼각형, 원거리와 저사양에서 616삼각형을 사용한다. 보호판은 별도다. 나뭇잎 실루엣은 공유 텍스처에 그린다. [보행자](../src/crowd.js)는 머리와 관절을 움직이고 비가 올 때 일부가 우산을 쓴다. 바뀐 지물에 맞춰 보행 경로와 운전 격자를 다시 계산했다.
- 변경된 거리 확인은 `node scripts/footpaths.mjs`, `node scripts/drive-grid.mjs`, `npm run build`, `npm test`, `npm run qa -- --landmarks --paving` 순서로 진행한다.

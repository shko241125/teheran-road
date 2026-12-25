# 삼성역 두 광장

[직접 걷기](http://127.0.0.1:4173/?visit=plaza) · [이전 화면과 비교](http://127.0.0.1:4173/showcase/index.html#build-16) · [지도 데이터](../data/details.json)

일시정지에서 **광장 산책**을 고르면 삼성역 계단 앞에서 시작한다. W로 걷고 Space를 함께 누르면 달린다. 지하에서 E나 **계단 안내**를 누른 뒤 전진을 유지하면 굽은 입구와 두 중간참을 따라 올라간다. 좌우 조향, 후진, 회피, 도약, 안내 끄기로 직접 조작할 수 있다. 차고에서 설호 S와 등강복을 선택해 두면 산책에서도 이어진다.

![광장과 지하](screens/landmark-square.jpg)

## 위치와 외형

| 반영 대상 | 근거와 범위 |
|---|---|
| 지하 개구부와 난간 | [광장](https://www.openstreetmap.org/way/74056399)과 [벽체](https://www.openstreetmap.org/way/838309248) 좌표를 대조했다. 15개 꼭짓점으로 도로에 구멍을 뚫어 지하에서 하늘이 보인다. |
| 계단과 지상 광장 | [계단](https://www.openstreetmap.org/way/838309249)의 방향, [광장](https://www.openstreetmap.org/way/838309246)과 [받침대](https://www.openstreetmap.org/way/838309247)의 윤곽을 기준으로 게임 좌표를 정했다. |
| 계단 방향과 공간 관계 | [스타필드 지하철 안내](https://www.starfield.co.kr/coexmall/about/directions.do?type=metro), [코엑스 밀레니엄광장](https://business.coex.co.kr/square/introduction/millennium/), [항공 사진](https://go.seoul.co.kr/news/newsView.php?id=20180413014009)으로 선큰 광장, 지상 가로수, 출입구와 아티움의 위치를 살폈다. |
| 조명과 표면 | [강남구 사진](https://www.gangnam.go.kr/board/photo_archive/1142/view.do?mid=fm0414), [지상 광장](https://tour.interpark.com/freeya/Spot/View.aspx?SpotNo=132767), [아티움 코너](https://kr.dstrict.com/press/?bmode=view&idx=13) 등을 참고했다. 원본 사진, 광고와 설치 작품은 배포 파일에서 제외했다. |
| 표시 면적 | [WTC Seoul 안내](https://www.wtcseoul.com/office/office10.php)에서 파르나스 미디어타워 양면 각 12.3×26m, 광장 7×3m, 지하 빌보드 7.2×4.4m를 참고했다. 그림과 표기는 219번 셔틀 이야기로 만들었다. |

[© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) · [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) · 2026-12-23 한국 추출본. 기존 절차에 따라 `scripts/details.py`로 경계를 다시 뽑은 뒤 `node scripts/footpaths.mjs`, `node scripts/drive-grid.mjs` 순으로 경로를 구웠다. 게임에서 저장하는 지도에도 원시 윤곽이 포함된다.

실제 깊이와 단수는 지도에서 확인되지 않아 4.8m, 높이 16cm인 30단, 중간참 두 곳으로 설계했다. ‘세 개의 파장’ 조형물, 상점 이름과 내부, 식재, 승객과 좌석은 창작이다. 서로 다른 시기의 자료를 바탕으로 제작했다. [강남구의 공사 관련 안내](https://www.gangnam.go.kr/gangnamlife/2026/html/vol366/sub01_05.html)도 참조했다. 현장 보행 안내로 이용할 수 없다. 지하 상점 안과 지하철 승강장은 플레이 구역 밖이다.

## 보폭과 경로

![매장을 지나는 해솔](screens/square-market.jpg)

- 계단에서는 몸통이 경사를 따라가고 양쪽 신발은 가로지르는 단의 높이를 따로 계산한다. 두 관절의 각도와 골반 높이로 다리 길이를 유지한다. 걷기와 달리기에서 단을 밟는 간격을 다르게 설정했다. 평지의 가속과 달리기 미션은 그대로다.
- [최초 검사](simulation/tread-before16.json)에서 밑창이 최대 156mm 들어갔다. 발만 보정했을 때 [골반 이동](simulation/tread-ik16.json)이 한 프레임에 213mm까지 커져, 보폭을 계단 간격에 맞추고 양쪽 다리가 체중을 미리 넘기도록 바꿨다. 초기 표의 jerk 값은 한 프레임 사이의 골반 높이 변화량이다.
- [다섯 속도 최종 검사](simulation/tread16.json)는 양방향, 두 복장으로 60Hz 신발 위치 18,848건을 대조했다. 지지 구간 7,524건은 오차를 줄이기 위해 밑창과 계단에 4mm를 남겼다. 최대 골반 이동은 57.01mm였다. 직선 통과 기준이다. [바닥 광선 검사](../tests/square.test.mjs)는 실제 삼각형과 높이 함수가 일치하는지도 확인한다.
- 첫 안내에서는 98곳 중 50곳에서 직진만 하면 통로 벽이나 손잡이에 걸렸다. 광장의 굽은 부분과 벤치 사이에서 보행자 반경을 고려해 연결 가능한 지점끼리만 잇고 경로를 다시 계산했다. [최종 7,805곳 검사](simulation/plaza-runs.json)는 지상까지 전부 도달했다. 달리기 키를 함께 사용해 중앙값 10.8초, 최장 15.267초였다. 좌석과 표시판을 확정하면서 출발점 수가 달라졌다.
- [키보드와 멀티터치](simulation/plaza-qa16.json) 및 [달리기 미션](simulation/paper-input16.json)을 Chrome에서 확인했다. 실물 휴대폰 검사는 남아 있다.

## 다시 검사하기

```sh
npm run build
npm test
node scripts/plaza-runs.mjs
npm start
```

다른 터미널에서 `npm run qa -- --plaza`, `npm run qa -- --tread`, `npm run qa -- --plazaShots`, `npm run qa -- --landmarks`를 실행한다. 촬영용 카메라는 시험 모드에서만 사용한다.

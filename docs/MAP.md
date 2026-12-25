# 심야선의 길찾기

[전체 지도](screens/atlas-wide.jpg)에서는 역삼역이 왼쪽, 삼성역이 오른쪽이다. 테헤란로를 기준으로 돌려 그린 지도이므로 북쪽은 나침반을 기준으로 읽는다. [역 이름 탭](screens/atlas-seolleung.jpg)을 선택해 확대하고 화면을 끌거나 두 손가락 사이를 넓힌다. 이동한 거리와 두 손가락 사용 여부를 기억해서 확대 후 손을 뗄 때 목적지가 생기지 않도록 했다. [모바일 안내 화면](screens/atlas-phone-guide.jpg)

### 어디까지 갈 수 있나

- [공공 지도 조사 및 원자료 가공](RESEARCH.md)을 거친 [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright)의 도로와 건물, 창작한 시설과 주행 공간을 함께 사용했다. [게임용 길찾기 격자](../data/drive-grid.json)는 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)으로 제공한다.
- [격자 생성](../scripts/drive-grid.mjs)에서 2.5m 간격으로 307 × 1,269칸을 검사한다. 건물과 거리 시설에서 반경 1.675m의 여유가 없는 칸을 뺀다. 이웃 칸 사이도 5등분해 장애물을 검사한다. 큰길에서 접근 가능한 227,813칸의 여덟 방향 연결과 이동 비용을 기록한다.
- [경로 계산](../src/wayfinding.js)은 도로 폭과 주행 방향을 고려한 가중 A* 탐색이다. 가깝고 폭이 넓은 진입 지점을 선호한다. 일부 공터도 지난다. 갈 수 없는 지점에는 가장 가까운 진입점까지의 거리를 안내한다. 현실의 일방통행과 보도 통행 규칙을 모두 구현하지 않았고 모든 차체의 회전 반경을 보장하지 않는다. 실제 길 안내에 사용할 수 없다.
- [주행 중 안내](../src/trip.js)는 앞 구간에서 가장 가까운 지점을 찾아 남은 거리를 갱신한다. 기존 경로에서 13m 넘게 벗어나거나 장애물에 가리면 다시 계산한다. 목적지 9m 이내라도 중간에 벽이 있으면 도착 처리하지 않는다.

### 측정

[건물 중심 2,126개에 찍은 결과](simulation/navigation-all.json)는 삼성역의 한 출발점에서 구했다. 기존에는 건물 좌표를 큰길에 투영했다. 새 방식으로 목표를 진입 지점에 옮겼을 때 거리의 중앙값은 218.22m에서 10.25m, 95백분위는 360.17m에서 25.35m로 줄었다. 가장 먼 보정은 120.64m다. 각 경로의 모든 선분을 0.72m 이하 간격, 반경 1.435m로 검사했다. 기존 탐색의 경로 실패 또는 장애물 겹침이 613건이었고 바뀐 탐색에서는 0건이었다. 이는 정적 공간의 검사이며 실제 운전 완주율을 뜻하지 않는다. 경로 계산의 중앙값은 Node.js에서 4.21ms에서 9.91ms로 늘어 매 프레임 계산하지 않도록 했다.

```sh
node scripts/drive-grid.mjs
node scripts/route-check.mjs 1 docs/simulation/navigation-repeat.json
node --test tests/navigation.test.mjs
npm run qa -- --atlas
```

[브라우저 검증](atlas-qa.json)에는 마우스 휠과 드래그, 두 손가락 확대, 휴대폰 화면에서 목적지 선택과 해제가 포함된다.

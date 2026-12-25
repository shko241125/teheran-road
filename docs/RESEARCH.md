# 조사 및 제작 기록

## 작품의 범위

[Rockstar Games의 공식 소개](https://www.rockstargames.com/VI)와 [공간 소개](https://www.rockstargames.com/VI/only-in-leonida/port-gellhorn)는 지역별 분위기와 이동이라는 장르 수준의 참고에 한정했다. 상용 게임의 코드, 맵, 이미지, 차량, 등장인물, 음원 및 UI 파일은 사용하지 않았다. 프로젝트는 공개 지리 자료에서 출발하고, 임무는 정전으로 끊긴 통신을 되살리는 복구 기사의 주행으로 정했다. 별도 인력으로 분리된 법률상 클린룸 심사를 진행한 것은 아니다.

## 게임에 반영한 지도

- 원자료는 [Geofabrik의 한국 OpenStreetMap](https://download.geofabrik.de/asia/south-korea.html) 중 [2026년 12월 23일 스냅샷](https://download.geofabrik.de/asia/south-korea/south-korea-261223.osm.pbf)이다. 294,868,298바이트의 PBF에서 필요한 구간을 잘라냈다. 원본 파일은 배포 묶음에서 제외했다.
- [OpenStreetMap 저작권 안내](https://www.openstreetmap.org/copyright)와 [OSMF의 출처 표시 지침](https://osmfoundation.org/wiki/Licence/Attribution_Guidelines)을 확인했다. 게임 화면, 메뉴 및 가공 데이터에 출처를 넣고 ODbL 1.0으로 공개한다. [데이터 라이선스](https://opendatacommons.org/licenses/odbl/1-0/)와 [가공 JSON](../data/corridor.json)을 함께 제공한다.
- [추출기](../scripts/extract.py)는 경도 127.03648°, 위도 37.500622°를 기준으로 경위도 1도당 각각 88,420m, 110,990m를 적용한 국지적 평면 근사를 쓴다. 도로축에 가깝게 0.334라디안 회전하여 종방향 −360~3,070m, 횡방향 ±510m에 점이 하나 이상 있는 객체를 선택한다. 자료의 두 좌표를 z, −x로 해석한다. 지형 고도는 평탄화했다.
- 추출물에는 건물 3,416개, 도로·보행로 등 843개, 지하철역 노드 4개와 출입구 26개, 공원·녹지 18개가 있다. 선릉역에는 노선이 다른 두 노드가 있다. 같은 2호선 삼성역과 역삼역 노드의 평면 직선거리는 약 2.48km다. 첫 미션은 교차로 서쪽부터 시작하므로 계기판에 나타나는 주행거리는 다르다.
- 503개 건물에 높이 태그가 있고, 높이 없이 층수만 있는 건물은 78개다. 후자에는 층당 3.65m를 사용했다. 나머지 2,835개는 외곽선 크기와 객체 번호로 재현 가능한 높이를 추정한다. 아주 작은 객체 등을 걸러 화면에는 3,415개를 배치하고 카메라 거리에 따라 일부만 그린다. 트레이드타워 228m, 강남파이낸스센터 204m, 파르나스타워 183m는 스냅샷의 높이 태그를 따른다.
- [세계 좌표 코드](../src/world.js)는 양방향 분리 도로의 중심을 주요 교차점에서 보간한다. 차로 폭, 신호, 차선, 가로수, 상점과 옥외광고는 게임용으로 정리했고 길가의 작은 구조물 두 개는 주행 공간을 위해 4m씩 옮겼다. 출구 번호의 위치는 OSM에 기반한다. 간판은 창작한 상호다. 게임 지도는 길찾기용 실측 자료가 아니다.
- [경로 코드](../src/navigation.js)는 실제 도로 주변을 우선하는 5m 격자 A* 탐색을 쓴다. 좁은 통로, 건물 사이의 작은 턱과 일방통행은 완전하게 반영하지 않는다.

## 검토한 추가 데이터와 범용 자산

| 자료 | 적용 판단 |
|---|---|
| [서울시 지하철역 좌표정보](https://www.data.go.kr/data/15171250/fileData.do) | 역 한글명·호선·환승역 좌표를 교차 검증할 후보로 확인했다. 이번 빌드는 OSM 역 노드를 일관되게 사용했다. |
| [서울교통공사 역세권 현황](https://www.data.go.kr/data/15044230/fileData.do?recommendDataYn=Y) | 출구별 주변 시설명을 제공한다. 표지판 고증을 위한 후속 자료로 분리했다. |
| [전국 GIS 건물통합정보 표준데이터](https://www.data.go.kr/data/15029175/standard.do) | 건물 공간정보를 담은 표준 자료다. 강남구의 도형 매칭과 좌표 변환을 검증한 후 높이 보강에 쓰는 것이 적절하다. 현재 게임에 이 자료의 높이를 사용하지 않았다. |
| [서울 S-Map](https://smap.seoul.go.kr/)과 [VWorld](https://www.spacen.or.kr/business/vworld) | 입체 도시 자료 제공 범위를 조사했다. 서비스의 타일이나 3D 모델을 가져오지 않았다. |
| [Overture Buildings](https://docs.overturemaps.org/guides/buildings/) | 건물 외곽과 속성 보완 후보로 조사했다. OSM과 겹치는 객체 및 출처별 이용 조건을 먼저 구분해야 한다. |
| [Poly Haven Asphalt 02](https://polyhaven.com/a/asphalt_02) | [CC0](https://polyhaven.com/license) 1K 확산 질감을 게임에 포함했다. 서로 다른 축척으로 샘플링해 물기와 반사에 사용했다. |
| [ambientCG](https://ambientcg.com/index.php)와 [Kenney City Kit Roads](https://kenney.nl/assets/city-kit-roads) | 범용 재질과 도로 모듈을 비교했다. 교차로 폭과 방향이 불규칙하여 직접 생성한 도로를 채택했다. |

## 모델, 그래픽과 사운드

- 해태 GT의 외판·유리 단면, 휠과 후미등, 윤해솔의 헬멧과 재킷, 배낭, 팔다리 관절을 [Three.js 메시 코드](../src/models.js)로 제작했다. AI 교통 차량은 가벼운 파생 메시다. 현재 직접 운전할 수 있는 차종은 해태 GT 하나다.
- [Three.js InstancedMesh](https://threejs.org/docs/pages/InstancedMesh.html)를 이용해 차선, 가로등, 나무, 차량과 보행자의 중복 형상을 묶었다. 건물은 구역별 버퍼에 합치고 창문은 셰이더에서 생성한다. 중계기를 켜면 선릉역부터 조명이 복구된다. 노면 반사는 별도 저해상도 패스로 그린다. 낮은 화질에서는 실시간 반사를 끈다.
- [Rust의 wasm32-unknown-unknown](https://doc.rust-lang.org/rustc/platform-support/wasm32-unknown-unknown.html)으로 이동 적분과 128대의 교통 흐름을 처리한다. 충돌, 미션, 추격과 그래픽은 JS에서 처리한다. 동일한 배열 레이아웃의 JS 대체 경로를 둔다.
- Sound에서 40초 길이의 오리지널 인스트루멘털과 6초 엔진 원본을 만들었다. 엔진음은 지속 구간 3.7초를 추출하고 레벨을 조정했다. 게임에는 MP3 두 개만 넣었다. 기존 상용 게임의 음원과 악보는 사용하지 않았다.
- 글꼴과 렌더러의 이용 조건은 [Pretendard](../public/licenses/Pretendard.txt), [Barlow Condensed](../public/licenses/Barlow.txt), [Three.js](../public/licenses/Three.txt)에 있다.

## 재현

Python 3.12와 osmium 4.4.0이 설치된 환경에서 프로젝트 루트의 아래 명령을 실행한다. 가공본이 이미 있으므로 일반적인 빌드에는 이 과정이 필요 없다.

```sh
python3 scripts/extract.py /path/to/south-korea-261223.osm.pbf
python3 scripts/enrich.py /path/to/south-korea-261223.osm.pbf
npm run build
```

## 219번 임무에서 새로 제작한 자료

무전 초상은 ImageGen으로 이 게임의 가상 인물 네 명을 한 장에 구성했다. 실제 인물, 게임 화면 또는 기존 캐릭터 이미지를 입력하지 않았다. 직접 작성한 3D 메시와 별개로 무전과 결말에 사용한다.

Sound에서 새로 생성한 추격용 기악곡을 유인 경로와 기록 도전에 사용했다. 같은 도구로 만든 짧은 무전 신호, 수신음, 충돌음도 추가했다. 여러 효과음이 섞인 테이크에서 말소리를 제외하고 신호 구간만 잘라 썼다. 부스트 전용 테이크는 음량이 너무 작아 쓰지 않았다. 원본의 엔진 재생 속도와 음량은 주행 상태에 따라 조절한다. 플레이 중 외부 서버로 소리를 요청하지 않는다.

## 주변 건물과 정류장

두 추출기는 같은 스냅샷과 원점을 사용한다. [district.json](../data/district.json)은 주행 구역 주변 약 1.39km 안에서 지도 ID가 겹치지 않는 건물 중 5,977개를 골랐다. 가장 긴 벽을 축으로 하는 직사각형으로 단순화하고 멀리 있는 낮은 건물을 생략했다. 1,205개는 높이 태그, 363개는 층수에 3.65m를 곱한 값, 4,409개는 바닥 면적과 ID로 추정한 값이다. 이 건물들은 시각적 배경이며 출입할 수 없다. 투영 좌표의 x는 테헤란로 기준 북쪽, z는 동쪽으로 증가한다. 원래 [corridor.json](../data/corridor.json)의 좌표와는 순서와 부호가 다르다.

시설은 정류장 38개와 도로 조명 122개를 포함한 지점 347개를 추출했다. 건물이나 주행 동선과 겹치면 가장자리로 옮기거나 생략한다. 게임의 버스 번호와 점포 이름, 운행 정보는 창작이며 실제 운행을 안내하지 않는다. 역 출구 번호는 주행 구역 자료에서 가져온다. 게임 속 정류장과 출구의 구조, 간판, 도색, 시설 규격은 코드로 만든 해석이다. 두 가공본은 일시정지 화면에서 개별 저장할 수 있다.

## 나머지 효과음과 실내외 전환

이 게임 전용으로 Sound에서 빗소리, 젖은 보도의 작업화 소리, 차 문과 타이어 마찰음을 각각 만들고 원본과 게임용 편집본을 청취했다. 비는 처음과 끝의 일부를 1.5초씩 겹친 16초 순환 구간이다. 차 안에서는 고음을 줄이고, 하차하면 직접 들리는 비의 비중을 높인다. 발소리는 서로 다른 7회 접지 구간을 0.32초 간격으로 보관한다. 실제 발이 닿는 위상과 연결하며, 정지·공중·상호작용 중에는 반복하지 않는다. 문은 걸쇠와 닫히는 소리 두 구간을 이어 사용한다. 운전 중 강한 제동에는 타이어음을 한 번 낸다. 소리는 M으로 켜며 외부 요청이 없다.

## 역삼동 테헤란로 231

[센터필드 임대 안내](https://www.centerfield.co.kr/lease-inquiry)에서 높이 158.9m와 서관 36층, 동관 35층을 확인했다. [운영사 소개](https://www.centerfield.co.kr/about)와 [층별 안내](https://shops.centerfield.co.kr/centerfield/floorMap.do)로 지상층의 연결과 외부 공간을 대조했다. [준 미쓰이 설계사무소](https://www.jma.co.jp/en/works/center-field/)의 저층부 사진과 [디에이그룹](https://www.dagroup.co.kr/eng/works/design.php?code=design&idx=922&page=1&ptype=view)의 수직 루버 및 공개공지 설명은 3D 외형을 설계할 때 참고했다. 과거 부지와 공사 경위는 [현대건설 현장 기록](https://www.hdec.kr/kr/newsroom/news_view.aspx?NewsListType=news_list&NewsSeq=25&NewsType=JOURNAL)에서도 확인할 수 있다. 외부 사진과 평면도 이미지는 배포물에 싣지 않았다.

[전용 추출기](../scripts/field-survey.py)가 위와 같은 OSM 스냅샷에서 점 243개, 길과 폐곡선 29개, 보행 구역 관계 4개를 읽는다. [원형 좌표](../data/centerfield.json)와 [산책 지도에 든 같은 지리 데이터](../gallery/v34/survey.js)의 survey 필드는 © OpenStreetMap contributors, [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)으로 제공한다. [3D 구현과 실제 지도 비교](GARDEN.md)에 게임을 위해 바꾼 부분을 기록했다.

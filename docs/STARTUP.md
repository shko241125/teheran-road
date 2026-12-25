# 처음 게임을 열 때의 지연

[웹 실행](https://shko241125.github.io/teheran-road/play/)과 [저사양 모드](https://shko241125.github.io/teheran-road/play/?lite=1)를 분리했다. 한 파일로 플레이할 때는 [오프라인 HTML](../Nightline.html)을 내려받으면 된다.

## 공개 주소에서 확인한 결과

| Chrome 모바일 화면 390×844 | 이전 단일 HTML | 빌드 02 웹 실행 | 빌드 07 거리 |
|---|---:|---:|---:|
| 맨 처음 내용이 보일 때 | 2,500ms | 648ms | 636ms |
| 첫 주행 프레임 준비 | 8,546ms | 2,142ms | 2,025ms |
| 다음 브라우저 프레임 | 8,607ms | 2,154ms | 2,036ms |
| 새로고침 시 주행 준비 | 8,190ms | 576ms | 641ms |
| 시작 전에 요청한 리소스 전송 합계 | 7,185KiB | 846KiB | 885KiB |

[이전 측정](simulation/start-public01.json) · [변경 후](simulation/start-public02.json) · [거리 추가 후](simulation/start-public07.json) · [지역 서버와 오프라인 비교](simulation/start-start02.json)

Mac에서 Chrome 모바일 에뮬레이션을 사용했다. 각 버전을 별도 브라우저 컨텍스트로 열고 다운로드 8Mbps, 업로드 1Mbps, 지연 60ms를 적용했다. 구간마다 첫 접속과 새로고침을 한 번씩 실행했다. CPU 제한은 없다. 실제 휴대전화의 GPU 속도, 캐시, 네트워크에 따라 값이 달라진다. 주행 준비 시점은 렌더러가 첫 화면을 제출해 로딩 표시를 끈 순간이다. 다음 프레임 이후 V 키로 운전석 전환이 되는지도 별도로 검사했다. 화면에 픽셀이 실제로 표시된 시각과 키보드 입력 지연은 별도로 측정하지 않았다.

## 바뀐 부분

- 소리와 큰 이미지를 자바스크립트 문자열에서 분리했다. 소리를 켜기 전에는 소리 파일을 요청하지 않는다. 캐릭터 메시는 도보로 바꾸거나 차고에서 처음 살펴볼 때 만든다.
- 글꼴은 게임 문구와 지도 지명에 쓰는 글자로 줄였다. 새 대사·지명을 넣을 때는 fontTools와 Brotli가 있는 Python으로 `python scripts/font-subset.py`를 실행한다. 원래 글꼴과 라이선스는 보존했다.
- 처음 그릴 때 아스팔트용 단색 텍스처를 제공하고 실제 표면을 비동기로 더한다. 로딩 중 탭을 바꾸어도 처음 그리기 전에 일시정지되지 않는다.
- 개발 서버는 압축 전송과 재검증을 사용한다. 오프라인판은 기존과 같이 파일 하나로 동작한다. GitHub Pages의 기존 북마크는 웹 실행 경로로 이동한다.

재현할 때는 `npm run build`, `npm start` 후 다른 터미널에서 `npm run qa -- --start --tag=local`을 실행한다. 공개 주소는 `npm run qa -- --start --live --tag=public-new`로 검사한다. [측정 스크립트](../scripts/start-qa.mjs)

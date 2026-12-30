# 테헤란로 심야선 작업 대원칙

구현을 한 번 마칠 때마다 해당 변경을 `shko241125/teheran-road`에 커밋하고 `origin/main`에 푸시해 공개 웹페이지에 반영한다.

- 게임을 변경하면 커밋 전에 `npm run build`로 웹 실행본과 오프라인 파일을 갱신하고, 해당 구현의 소스와 배포 파일을 함께 커밋한다. 관련 없는 작업과 비공개 파일은 포함하지 않는다.
- 푸시한 커밋의 GitHub Pages 배포 결과를 확인하고 커밋과 [공개 게임](https://shko241125.github.io/teheran-road/play/) 또는 [변경한 페이지](https://shko241125.github.io/teheran-road/)의 링크를 알린다.
- 커밋, 푸시 또는 배포가 실패하면 완료된 단계와 남은 문제를 구분해 알린다.

캐릭터와 동작이 필요하면 `scripts/opengame.mjs`로 [OpenGame GCD](https://opengame.io/gcd)의 공개 MCP를 검색해 활용할 수 있다. 선택한 모델의 이용 조건과 리그를 확인하고, 원본은 로컬 빌드 캐시에 둔다. 게임에 통합한 결과와 출처만 배포한다.

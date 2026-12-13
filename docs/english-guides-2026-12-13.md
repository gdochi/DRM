# 2026-12-13 사용 가이드와 영어 촬영 자료

한국어·영어·스페인어·프랑스어·포르투갈어에 같은 영어 원본을 사용했다. [검사 기록](evidence/english-guides-20261213/checks.json)에 원본과 시험 JAR의 SHA-256, 클라이언트 결과, 매체별 SHA-256과 브라우저 검사 수를 기록했다. 영상 7편 중 2편은 실제 클라이언트에서 기록한 시간 순서대로 인코딩했고 5편은 영어 원본 캡처를 장당 4초간 보여 준다. 화면 순서 영상으로 서버 적용이나 연속 조작을 입증하지 않는다.

## 이번에 실행한 검사

- **DNPC 0.1.8**. Forge 47.4.16 / Minecraft 1.20.1 / Small Ships 2.0.2. Java 17.0.8에서 원본 JAR의 매니페스트를 읽을 때 `only DEFLATED entries can have EXT descriptor`가 발생했다. 작업 폴더의 시험 복사본만 다시 압축했다. 파일 이름과 순서, 압축 해제한 1,378개 항목의 바이트가 모두 일치했다. 원본 실행 문제는 해결되지 않았다. 기존 ship-client 검증 코드를 새 선박 선택 버튼과 영문 예제 이름에 맞춰 사용했다. 실제 선박 UUID 저장, 이동, 일반석 탑승, 일정 종료 후 부두 하차를 확인했다. 205프레임을 기록했다.
- **MWENT 0.1.1**. Fabric 26.3 / Loader 0.19.3. 첫 Java 25.0.1 실행은 리소스 로드 중 종료됐다. Java 25.0.2와 40fps 상한으로 실행한 PackReview는 170프레임을 기록했다. 첫 팩 결과까지 148프레임을 사용했다. 고정 카드로 조기 해제 방지, 네 장 공개, 세 후보 중 한 장 선택, 결과 다섯 장, 건너뛰기와 재개를 검사했다. 월드·서버 지급은 검사 범위 밖이다. 21시 21분 빌드를 사용했다. 검사 중 같은 버전의 21시 33분 빌드로 교체되어 비교 시점의 원본과 시험본 해시가 다르다. 변경된 8개 항목은 전투 표시, 카드명 처리와 러시아어 리소스이며 카드팩 화면 클래스와 영어 언어 파일은 동일했다.

## 기존 검증 자료와 근거

| 자료 | 원본 위치와 확인 범위 |
| --- | --- |
| DCE 0.3.4 | `CO_D_Cobblemon_editor/verification/dce-debug-en-2026-12-13`의 03~05와 report.txt. AiReview, AiReviewNetworking, ReviewArchiveClient에서 종료 전 접근 및 저장 위치 대조 |
| Spawn Control | `spawn-control-015-fabric263`의 두 설정 화면과 `26.3_D_SpawnControl/docs/verification/diagnostics-ui-20261104/diagnostics-en-drawing.png`. 화면은 0.1.5이며 0.1.6의 규칙·위치·성공 예산은 SpawnBudget과 SpawnControlDocument에서 확인 |
| DW | `reports/card-divider-live-20261206`의 0.3.4 Overview. 0.3.5 Forge, 0.3.6 Fabric·NeoForge의 서버 설정은 각각 JAR과 소스에서 확인 |
| DWE 0.3.5 | `CO_DWE/reports/card-dividers-live-20261206`의 overview-top, gimmicks, crew. Forge 1.20.1 차량 편집기 탭 비교 |
| Minigames 0.1.8 | `CO_D_MiniGames/verification/arcade-0.1.8/six-editors`의 영어 화면. 경품 직렬화와 도움말 최종 조정 전 촬영본이다. 게임별 규칙은 해당 검증 보고서와 대조 |
| MWENT 이관 | `GLOBAL_MWENT/README.md`, 두 계열의 `mwent/ai/index.json`과 QA 기록 RUN-20261204-031, RUN-20261213-040. 특정 조합의 호환성 결과를 전체 로더의 최소 버전으로 적용하지 않았다. |

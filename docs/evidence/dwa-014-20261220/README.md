# Dochi's World Atlas 0.1.4 문서 점검

2026-12-20 한국 시간 기준으로 Java Edition 문서를 갱신했다. [파일별 해시와 검사 결과](checks.json), [홈 카드](card.png), [모바일 경로 표](files.png)를 함께 보관한다.

## 문서와 버전

- 한국어, 영어, 스페인어, 프랑스어, 포르투갈어의 기존 MapIcon 세 페이지를 DWA 가이드 12개로 교체했다. 일본어, 중국어, 러시아어는 기존 위키의 영문 본문 대체 방식을 따른다.
- 0.1.4 기준은 `CO_D_WorldAtlas` 및 `26.3_D_WorldAtlas`의 배포 매니페스트와 JAR 5개, 각 프로젝트의 소스와 `docs/release-0.1.4`, `CO_D_WorldAtlas/verification/preflight-0.1.4` 및 Java판 작성자 기록이다. 5개 JAR의 SHA-256과 모드 아이콘을 대조했다. 각 JAR에서 내장 NPC 아이콘 1,476개, 레이더 그림 405개와 주요 UI 문구를 확인했다.
- [CurseForge 프로젝트](https://www.curseforge.com/minecraft/mc-mods/dochi-s-world-atlas)의 프로젝트 번호 1738703과 이전 파일의 ID, 업로드 시각, 파일명 및 원문을 유지했다. 위키 제품 키와 배포 링크를 새 이름으로 옮겼다. 개발본과 11월 7일 공개된 MapIcon Integration 0.1.3은 다르다. 업로드가 확인되지 않은 0.1.4 다운로드나 공개 체인지로그 항목을 생성하지 않았다.
- 새 로고는 작업 시작 시 존재한 `_modLogo/dochi_world_atlas.png`를 그대로 사용한다. 이전 로고를 덮어쓰던 동기화 항목을 제거했다. 16px 모드 아이콘은 DWA의 Fabric 리소스에서 가져왔다.

## 영상

`CO_D_WorldAtlas/showcase/World-Atlas-English-HD`의 원본 14편을 사용했다. 두 촬영 폴더 `build/task/atlas-film`과 `build/task/atlas-quests-film`에서 `options.txt`의 `lang:en_us`, 로그의 Fabric 1.21.1과 DWA 개발본 0.1.3을 확인했다. 영상별로 앞·중간·뒤 프레임에서 표시 언어와 조작을 확인했다. 퀘스트 영상은 DRM 0.3.6과 FTB Quests 2101.1.24가 설치된 환경이다.

- `src/media/guides/dwa-013`의 번호는 촬영 당시 개발본 표기다. 원본 1920×1080의 화면 비율과 재생 순서를 유지하고 브라우저용 MP4, WebM 및 PNG 포스터로 변환했다. 5개 언어판이 영어 화면을 공유한다.
- 최종 Fabric 1.21.1 JAR과 두 촬영 JAR의 영문 키를 대조했다. 최종본에서 추가된 문구는 `worldatlas.pins.questFull`이다. 최신 저장과 권한 처리는 `PingList`, `QuestPings`, `QuestMapBridge`, `GlobalFeatures`, `WorldAtlasServer`, `SettingsStore` 및 회귀 검사 기록에 맞췄다. 영상은 실제 조작 예시이며 최종본의 한도나 오류 복구를 재현한 시험 자료로 사용하지 않았다.
- 새 게임이나 서버 인스턴스를 실행하지 않았다. 다른 로더에서 같은 화면을 촬영하지 않았다.

## 확인한 범위

- `npm.cmd run build -- --strict-changelogs`, `npm.cmd run verify`, `npm.cmd run verify:translations` 통과. 5개 언어의 JSON 예제 15개를 파싱했다.
- `npm.cmd run verify:changelogs`에서 357개 릴리스 경로를 검사했다. `scripts/verify-changelog-localization.mjs`와 `scripts/verify-release-note-sources.mjs`도 통과했다.
- `npm.cmd run verify:videos`를 DWA 영상 8개 페이지에 한정해 5개 언어와 2개 화면 폭에서 140건 확인했다. 14개 고유 영상에서 탐색, 일시 정지, 반복, 부분 요청, MP4 대체 재생을 확인했다.
- Chrome에서 8개 UI 언어와 12개 페이지를 320, 390, 1440px로 열어 288개 조합의 문서 로드, 언어, 가로 넘침을 확인했다. 예전 문서 3개, 제품 루트, 로더별 체인지로그 5개, 이전 0.1.2 문서 링크의 이동을 확인했다.

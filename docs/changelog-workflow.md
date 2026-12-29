# 모드별 공개 체인지로그

홈의 각 모드 카드에서 **Open docs 바로 오른쪽**에 **Changelog** 버튼을 둔다. 문서와 체인지로그는 별도 탭으로 이동한다. 체인지로그에서는 **로더 → Minecraft 버전 → 모드 버전**을 선택하고, 해당 환경·배포 버전의 기록 하나만 표시한다. MWENT의 Changelog는 독립 모드 기록(#changelog/mwent)으로 연결하고, 바로 오른쪽의 **카드 아이콘**은 별도 **버전별 카드 변경** 문서로 연결한다.

## 파일과 화면 단위

- 체인지로그의 모드 단위는 홈의 모드 카드와 같다. DRM은 `#changelog/core` 한 화면에 Forge, NeoForge, Fabric을 함께 표시한다. Forge 안에는 `1.20.1`, NeoForge와 Fabric 안에는 각각 `1.21.1`과 `26.3`을 두고, 그 아래에서 모드 버전을 선택한다.
- 문서용 `Forge 1.20.1` / `Fabric / NeoForge 1.21.1 / 26.3` 환경 전환은 체인지로그에 표시하지 않는다. 체인지로그 제목과 모드 선택에는 공통 모드 이름을 쓰며, **Open docs**는 선택한 릴리스 환경의 문서로 연결한다.
- `core`와 `core-fabric` 원문 폴더는 출처별로 유지하되 화면에서는 같은 DRM 모드로 모은다. 기존 `#changelog/core-fabric/...` 주소는 로더·Minecraft 버전·모드 버전을 보존해 `#changelog/core/...`로 연결한다.
- 공개 원문은 `content/changelogs/<product>/<모드 버전>.json`에 보관한다. 파일 하나에 모드 버전 하나만 담고, `files` 안에서 공개 파일 ID·로더·Minecraft 버전·업로드 날짜·원문을 각각 유지한다.
- 예: `content/changelogs/dochi-npc-core/0.1.2.json`. `Forge / 1.20.1`, `NeoForge / 1.21.1`, `NeoForge / 26.3`, `Fabric / 1.21.1`, `Fabric / 26.3`은 화면에서 별도 선택 항목이다.
- 주소는 `#changelog/<product>/<loader>/<minecraft>/<mod-version>`이다. 예: `#changelog/dochi-npc-core/NeoForge/26.3/0.1.2`.
- `Global`·`Common Changes`는 선택한 환경에 포함한다. 환경별 제목·중첩 목록·호환 표는 해당 로더와 Minecraft 버전에 맞는 항목만 표시한다. 같은 환경의 Added·Fixed·Changed·Improved 분류는 각각 한 번으로 합친다.
- 지원 환경이 다른 모드 버전을 합쳐 쓰거나, 한 파일의 본문을 다른 파일·버전의 기록으로 대체하지 않는다. CurseForge 파일 이력에는 공개된 파일이 있는 환경만 표시하며, 명시적으로 게시한 작성자 기록은 그 원문의 확정 적용 환경을 표시한다.
- 기존 `content/<언어>/200-changelog-*.md` 주소는 유지하되, 같은 모드 버전의 새 체인지로그 화면으로 연결한다. 일반 문서 메뉴·검색에는 혼합 릴리스 본문을 표시하지 않는다.
- MWENT 카드 이력은 `#mwent/releases`에서 버전별로 확인한다. `section: card-history`인 카드 비교·스펙 문서는 일반 릴리스 화면으로 넘기지 않는다. 공개된 카드 비교 근거의 로더·Minecraft 범위를 보존하며, 비공개 0.1.5 작업본은 숨김 상태를 유지한다. 홈 버튼은 MWENT의 `wikiMods.cardHistoryPage` 설정을 따른다.

## 공개 기준

- 2026-12-29에 MWENT 0.1.3 작성자 기록의 추가 4건, 수정 4건, 변경 2건, 개선 5건과 MWENT World Core 없이 카드 모델과 아이콘을 사용할 수 있다는 안내를 Forge 1.20.1과 Fabric·NeoForge 1.21.1/26.3에 공통으로 반영한다.

- 2026-12-26에 DWE 0.3.6 작성자 원문의 클라이언트·서버 업데이트 안내와 추가 2건, 변경 1건을 Forge 1.20.1과 Fabric·NeoForge 1.21.1에 반영한다. 0.3.5에는 모드 목록 아이콘을 추가한다. 0.3.3은 수정된 원문에 맞춰 공통 5건을 표시하고, B-2 호환성 안내와 차량 팩 지원은 Forge·NeoForge에만, 키보드 입력 오류는 Forge에만, 월드 진입 오류는 NeoForge에만 표시한다.

- 2026-12-20에 리얼아머 0.1.8 작성자 원문의 추가 4건을 Forge 1.20.1과 Fabric·NeoForge 1.21.1/26.3에 공통으로 반영한다.

- BattleWorks 0.2.1 작성자 원문의 추가 2건, 수정 3건, 개선 2건을 Forge 1.20.1과 Fabric·NeoForge 1.21.1/26.3에 공통으로 표시한다.

- 2026-12-20에 Dochi's World Atlas 0.1.4 작성자 원문의 설치·Java API 이전 안내 2개와 추가 9건, 수정 1건, 변경 2건을 Forge 1.20.1과 Fabric·NeoForge 1.21.1/26.3에 공통으로 반영한다.

- 2026-12-19에 DNPC 0.1.9 작성자 원문의 공통 변경 10개를 Forge 1.20.1과 Fabric·NeoForge 1.21.1/26.3에 반영한다.

- 2026-12-15에 MWENT 0.1.2 작성자 기록의 추가 5건, 변경 9건, 개선 3건을 Forge 1.20.1과 Fabric·NeoForge 1.21.1/26.3에 공통으로 반영한다.

- 2026-12-13에 MWENT 0.1.1 작성자 기록의 변경 35개와 월드 복사본 이전 및 로컬 카드 리소스 안내 2개를 Forge 1.20.1과 Fabric·NeoForge 1.21.1/26.3에 공통으로 반영한다.

- 2026-12-13에 미니게임스 0.1.7 작성자 기록에 누락된 10개 항목을 보완하고 0.1.8의 변경 20개와 MWENT 별도 설치·월드 복사본 이전 안내를 추가한다. 두 버전 모두 Forge 1.20.1과 Fabric·NeoForge 1.21.1/26.3에 공통으로 표시한다.

- 2026-12-13에 코블몬 에디터 0.3.4 작성자 원문 6개 항목을 Fabric과 NeoForge 1.21.1에 공통으로 반영한다.

- 2026-12-13에 DRM 0.3.6 작성자 원문 38개 항목을 반영한다. 공통 12개를 포함해 Forge 1.20.1은 16개, Fabric 1.21.1은 30개, NeoForge 1.21.1은 24개, Fabric 26.3은 25개, NeoForge 26.3은 22개를 표시한다. CustomNPCs 항목은 Fabric 1.21.1에만 표시한다.
- 2026-12-13에 DNPC 0.1.8 작성자 원문을 반영한다. Small Ships 선택 설치 안내와 승하선 일정은 Forge 1.20.1과 Fabric·NeoForge 1.21.1에, 스킨 및 DRM 공격 설정은 Fabric·NeoForge 26.3에만 표시한다.
- 2026-12-12에 `[LOG] Change Log/스폰컨트롤/`의 0.1.6과 0.1.7 작성자 원문을 위키의 0.1.6 기록 하나로 합친다. 공통 변경 6개는 Forge 1.20.1과 Fabric·NeoForge 1.21.1/26.3에 표시한다.

- 2026-12-06에 코블몬 에디터 0.3.3의 작성자 기록을 `[LOG] Change Log/Dochi's Cobblemon Editor/0.3.3.md` 최신 원문 24개 항목으로 갱신한다. 코블바이크 설치 도구와 개인용 키트를 포함한 공통 변경 21개는 Fabric·NeoForge 1.21.1에 표시한다. 몬스터볼 프리셋 개선은 Fabric 1.21.1에, 몬스터볼 에디터 추가와 포켓몬 제출·배틀 스케줄러 번역 개선은 NeoForge 1.21.1에 표시한다.

- 2026-12-04에 BattleWorks 0.2.0 작성자 원문 9개 항목을 반영한다. 공통 변경은 Forge 1.20.1과 Fabric·NeoForge 1.21.1/26.3에 표시한다.

- 2026-12-04에 DRM 0.3.5의 작성자 원문 8개 항목을 반영한다. 공통 변경은 다섯 환경에 표시한다. NPC Shop 구매 행 수정은 Forge 1.20.1, NPC Spawner 변경은 Fabric·NeoForge 1.21.1/26.3, 퀘스트 수동 완료 수정은 NeoForge 1.21.1/26.3에 표시한다.

- 2026-12-04에 `[LOG] Change Log`의 DW 0.3.3 원문 5개 항목으로 작성자 기록을 갱신하고 DWE 0.3.4 원문 11개 항목과 클라이언트·서버 버전 일치 안내를 추가한다. 두 버전의 공통 변경은 Forge 1.20.1과 Fabric·NeoForge 1.21.1에 표시한다.

- 2026-12-04 사용자 요청으로 DNPC 0.1.7의 `[LOG] Change Log/DNPC/0.1.7.md` 원문 6개 항목을 작성자 기록으로 반영한다. 공통 변경 5개는 Forge 1.20.1과 Fabric·NeoForge 1.21.1/26.3에 표시한다. Carry On 충돌 수정은 Fabric·NeoForge 26.3에만 표시한다.

- 2026-12-03 사용자 요청으로 코블몬 에디터 0.3.3의 `[LOG] Change Log/Dochi's Cobblemon Editor/0.3.3.md` 원문 9개 항목을 작성자 기록으로 반영한다. 공통 변경은 Fabric·NeoForge 1.21.1에 표시한다. 몬스터볼 프리셋 개선은 Fabric 1.21.1, 몬스터볼 에디터 추가는 NeoForge 1.21.1에 표시한다.

- 2026-11-29 사용자 요청으로 BattleWorks 0.1.9의 `[LOG] Change Log/배틀워크스/0.1.9.md` 원문 25개 항목을 작성자 기록으로 반영한다. 공통 변경은 Forge 1.20.1과 Fabric·NeoForge 1.21.1/26.3에 표시한다. TaCZ 연동과 Ashline Marshal 변경은 Forge 1.20.1 및 Fabric·NeoForge 1.21.1에, Punish Shield 충돌 수정은 Forge 1.20.1에만 표시한다.

- 2026-11-29 사용자 요청으로 DRM 0.3.4의 `[LOG] Change Log/DRM/0.3.4.md` 원문 25개 항목을 작성자 기록으로 반영한다. 공통 변경 24개는 Forge 1.20.1과 Fabric·NeoForge 1.21.1/26.3에 표시한다. DNPC 대화 초상화의 GeckoLib 스킨 수정은 Fabric·NeoForge 1.21.1/26.3에만 표시한다.

- 2026-11-29 사용자 요청으로 코블몬 에디터 0.3.2의 `[LOG] Change Log/코블몬 에디터/0.3.2.md` 원문 22개 항목을 작성자 기록으로 반영한다. 공통 변경은 Fabric·NeoForge 1.21.1에 표시하고, Battle Presentation의 BBS 모델 지원은 Fabric 1.21.1에만 표시한다.

- 2026-11-29 사용자 요청으로 DNPC 0.1.6의 `[LOG] Change Log/DNPC/0.1.6.md` 원문 8개 항목을 작성자 기록으로 반영한다. 공통 변경은 Forge 1.20.1과 Fabric·NeoForge 1.21.1/26.3에 표시한다. Create Fly 6.0.9-1의 Fabric Loader 0.19.5 안내는 Fabric 26.3에 표시한다.

- 2026-11-22 사용자 요청으로 코블몬 에디터 0.3.1의 `[LOG] Change Log/코블몬 에디터/0.3.1.md` 원문 4개 항목을 작성자 기록으로 반영한다. 트레이너 AI 변경은 Fabric과 NeoForge의 Minecraft 1.21.1에 공통으로 표시한다.

- 2026-11-22 사용자 요청으로 DRM 0.3.3의 `[LOG] Change Log/DRM/0.3.3.md` 원문 9개 항목을 작성자 기록으로 반영한다. GUI 캐시 로그 수정은 Forge 1.20.1과 Fabric·NeoForge 1.21.1, 통화 HUD 동기화 로그 수정은 Fabric·NeoForge 1.21.1/26.3, FTB Quests 선택기 수정은 Fabric·NeoForge 1.21.1에 표시한다.

- 2026-11-22 사용자 요청으로 BattleWorks 0.1.8의 `[LOG] Change Log/배틀워크스/0.1.8.md` 원문 6개 항목을 작성자 기록으로 반영한다. Forge 1.20.1과 Fabric·NeoForge 1.21.1/26.3의 다섯 환경에 공통 변경을 표시한다.

- 2026-11-15 사용자 지시로 DNPC 0.1.4를 `[LOG] Change Log/DNPC/0.1.4.md`에서 작성자 기록으로 반영한다. Forge 1.20.1과 Fabric·NeoForge 1.21.1/26.3의 다섯 환경을 구분하고, Create 열차 연계는 실험적 기능으로 표시한다. 기존 공개 파일 목록과 이전 버전은 보존한다.

- 2026-11-14 사용자 지시로 DRM 0.3.2의 `[LOG] Change Log/DRM/0.3.2.md` 원문 19개 항목을 작성자 기록으로 게시한다. Forge 1.20.1과 Fabric·NeoForge 1.21.1/26.3의 다섯 환경에 표시하며, Create: Numismatics는 Forge 1.20.1과 NeoForge 1.21.1에만 표시한다. 기존 공개 파일 목록과 이전 버전은 보존한다.

- 2026-11-14 사용자 지시로 미니게임스 0.1.7의 정리된 체인지로그를 `[LOG] Change Log/미니게임스/0.1.7.md`에서 작성자 기록으로 반영한다. Forge 1.20.1과 Fabric·NeoForge 1.21.1/26.3의 다섯 환경에 공통 변경을 표시한다. 신규 Snake·장난감 러시안 룰렛의 개발 중 수정 이력은 별도 릴리스 항목으로 나열하지 않는다. 기존 공개 파일 목록과 0.1.6 원문은 보존한다.

- 2026-11-14 사용자 지시로 코블몬 에디터 0.3.0을 `[LOG] Change Log/코블몬 에디터/0.3.0.md`에서 작성자 기록으로 게시한다. 코블폰은 이번 버전의 최초 추가 기능이므로 세부 기능을 나열하지 않고 Added 한 항목으로 기록한다. Fabric·NeoForge 1.21.1의 두 환경에 표시하며, 기존 공개 버전과 파일 확인 목록은 보존한다.

- 2026-11-13 사용자 지시로 BattleWorks 0.1.7의 정리된 15개 항목을 `[LOG] Change Log/배틀워크스/0.1.7.md`에서 작성자 기록으로 반영한다. Forge 1.20.1과 Fabric·NeoForge 1.21.1/26.3의 다섯 환경을 구분한다.

- 2026-11-07 사용자 지시로 DRM 0.3.1과 코블몬 에디터 0.2.9도 `[LOG] Change Log` 원문을 작성자 기록으로 게시한다. DRM은 Forge 1.20.1과 Fabric·NeoForge 1.21.1/26.3, 코블몬 에디터는 Fabric·NeoForge 1.21.1로 구분한다.
- 2026-11-07 사용자 지시로 DW·DWE 0.3.2는 작성자가 확정한 `[LOG] Change Log` 원문을 CurseForge 업로드에 앞서 docs에 게시한다. 이 명시적 작성자 게시 경로는 `source: "author"`, `publishedAt`, `environments`, 원문 `markdown`과 `html`로 기록하며, 아래 CurseForge 파일 검증 기준과 분리한다. 로더·Minecraft 범위는 확정 원문의 범위만 사용한다.
- 2026-11-07 사용자 지시로 리얼아머 0.1.5도 `[LOG] Change Log/리얼아머/0.1.5.md` 원문을 작성자 기록으로 게시한다. Forge 1.20.1, Fabric·NeoForge 1.21.1/26.3의 5개 환경을 구분한다. CustomNPCs 저항 순서 설정은 Forge 1.20.1과 Fabric·NeoForge 1.21.1, 설정 저장 실패 복구는 Fabric, DNPC 전용 Curios 방어 계산은 Forge·NeoForge에만 표시한다.
- 작성자 기록에는 공개 파일 ID·업로드 시각·다운로드 URL·`status: 4`를 만들지 않는다. 화면에는 실제 문서 게시 날짜와 해당 로더의 본문이 표시되고 다운로드 버튼은 생략된다. 실제 공개 파일이 확인되면 확인 목록과 공식 파일별 원문으로 전환한다. 기존 공개 버전·검증 목록은 유지한다.

- **CurseForge 파일 이력에는 실제 업로드된 버전만** 기록한다. 명시적인 작성자 게시 지시 없이 로컬 JAR, 개발 소스의 버전, `[LOG] Change Log` 파일의 존재만으로 공개된 버전으로 취급하지 않는다.
- 같은 버전의 로컬 체인지로그가 게시 후 추가 수정되었을 수 있으므로, 최초 공개 기록은 CurseForge에 게시된 본문을 기준으로 삼는다.
- 파일 목록에는 실제 업로드된 로더·Minecraft 조합만 적는다. 다른 로더의 빌드 성공으로 공개 범위를 확대하지 않는다.
- 모드 버전은 그대로 사용한다. 문서 수정은 모드의 릴리스 변경 사항에 넣지 않는다.

- 2026-11-08 사용자 지시로 리얼아머 0.1.6도 `[LOG] Change Log/리얼아머/0.1.6.md` 원문을 작성자 기록으로 게시한다. Forge 1.20.1, Fabric·NeoForge 1.21.1/26.3의 5개 환경에 공통 변경을 표시한다. 기존 0.1.5 기록과 공개 파일 확인 목록은 보존한다.

## 확인과 추가

- 2026-11-09 공개 파일 재확인: DWE는 진행 중인 별도 작업이므로 인덱스·본문을 변경하지 않는다. `node scripts/refresh-published-releases.mjs --apply`는 DWE를 제외하고 CFWidget으로 후보를 찾은 뒤 CurseForge의 파일 정보·공개 상태·변경 기록을 검증한다. 모든 조회가 성공한 뒤에만 백업과 콘텐츠 갱신을 수행한다.
- 공식 변경 기록이 이 위키의 **View Change Log** 링크뿐인 경우 원문 HTML은 파일별로 그대로 보존하고, 기존 작성자 본문을 해당 버전의 `authorNotes`에 유지한다. 화면에서는 검증된 실제 파일의 다운로드·업로드 시각과, 같은 환경의 작성자 본문을 함께 표시한다. 링크만 다시 보여 주는 순환을 만들지 않으며 작성자 본문이 없는 환경은 오류로 처리한다. 실제 내용이 있는 공식 변경 기록을 작성자 본문으로 덮어쓰지 않는다.
- 같은 버전에서 아직 CurseForge 파일이 없는 환경은 기존의 명시적 작성자 게시를 유지하며 다운로드를 만들지 않는다. `sync:changelogs`도 연결된 `authorNotes`를 보존한다. 문서 보강만으로 모드 릴리스 체인지로그를 변경하지 않는다.

- 2026-11-08 사용자 지시로 DNPC 0.1.3도 `[LOG] Change Log/DNPC/0.1.3.md` 원문을 작성자 기록으로 게시한다. Forge 1.20.1, Fabric·NeoForge 1.21.1/26.3의 5개 환경을 구분하고, Create 작업 등 환경별 변경은 원문의 적용 범위에만 표시한다. 기존 0.1.2 기록과 공개 파일 확인 목록은 보존한다.

1. 모드의 CurseForge 파일 목록에서 버전과 파일 ID를 확인한다. 공개 CFWidget 인덱스 `https://api.cfwidget.com/<projectId>`는 목록을 조사하는 보조 수단이다.
2. CurseForge 공개 파일 정보 `https://www.curseforge.com/api/v1/mods/<projectId>/files/<fileId>`와 게시된 변경 기록 `.../change-log`를 읽는다. 파일명, 버전, 로더, 게임 버전, 업로드 시각, 공개 상태를 대조한다.
3. 검증 결과를 `content/changelogs/published.json`에 추가한다. 기존 공개 버전과 파일 ID는 보존한다. 조회할 수 없는 버전은 확인될 때까지 추가하지 않는다.
4. `npm.cmd run sync:changelogs`로 확인 목록의 공식 파일 정보와 릴리스 노트를 읽어 버전별 JSON을 갱신한다. 공개 상태·파일명이 일치해야 저장한다. 일부 파일 조회에 실패하면 불완전한 버전으로 덮어쓰지 않는다. 각 JSON의 원문과 출처 URL·조회 시각을 보존하며, 릴리스 항목을 임의로 고치지 않는다.
5. `scripts/changelog-data.mjs`가 빌드 시 환경별 항목을 나누고 `dist/assets/changelogs.js`를 생성한다. 본문은 영어 원문과 `content/changelog-translations/<언어>.json`의 번역 7종을 제공한다. 원문 버튼으로 같은 환경과 버전의 영문을 확인한다. 다운로드는 선택한 환경·모드 버전의 파일에 연결하며 날짜는 UTC다. 모드 버전은 최신순으로 정렬한다.

6. `npm.cmd run build -- --strict-changelogs`, `node scripts/verify-changelog-localization.mjs`, `npm.cmd run verify`, `npm.cmd run verify:translations`, `npm.cmd run verify:changelogs`를 실행한다. 빌드는 확인 목록과 다른 프로젝트·버전·환경·파일 ID 또는 누락된 공개 파일이 있는 체인지로그를 거부한다. 브라우저 검사는 각 환경·모드 버전의 본문과 다운로드, 예전 주소의 연결, 모바일 배치와 잘못된 주소를 확인한다.

### 번역 검토

먼저 해당 버전의 기능과 화면을 확인한다. 버튼을 지칭할 때는 모드의 `assets/<모드 ID>/lang`에서 같은 번역 키를 대조하고, 문장에서는 플레이어가 하는 일과 결과를 설명한다. 실제로 영어로 표시되는 모드명이나 기능 이름은 검색할 수 있게 남긴다.

| 영문 | 문맥에 따른 표현 |
| --- | --- |
| editor / inspector | 편집 도구는 에디터, 선택한 항목의 속성을 보여 주는 패널은 속성 패널로 구분한다. |
| stock / inventory / Stock Ticker | 판매할 수 있는 수량은 재고, 아이템 보관 공간은 인벤토리, Create의 주문 창구는 Stock Ticker로 쓴다. |
| balance / change | 계좌에 남은 금액은 잔액, 결제하고 돌려받는 돈은 거스름돈으로 쓴다. |
| cooldown | 트레이너는 재도전 대기시간, 스포너는 재소환 대기시간, 피해 판정에서는 피격 후 무적 시간으로 구분한다. |
| Save As / overwrite | 다른 이름으로 저장과 덮어쓰기를 구분한다. 저장 실패 시 원본에 미치는 영향도 명시한다. |
| fixed | 분류 제목이면 수정, fixed level은 고정 레벨, fixed a crash는 어떤 조건에서 게임이 종료됐는지 설명한다. |

문장마다 행동 주체, 발생 조건, 결과, 부정 표현과 예외를 대조한다. 같은 글머리표에 두 문장이 있으면 두 번째 문장까지 확인한다. 수치와 단위, 접근 권한, 모드 의존성, 로더 제한은 생략하지 않는다. `{1}` 등의 자리표시자는 실제 화면에서 어떤 버튼이나 코드로 바뀌는지 확인한다.

용례를 확인할 때는 [Microsoft의 파일 저장 안내](https://support.microsoft.com/ko-kr/office/collab-files/where-is-save-as), [Shopify의 재고 관리 문서](https://help.shopify.com/ko/manual/inventory-and-locations), [월드 오브 워크래프트 긴급 수정 사항](https://news.blizzard.com/ko-kr/article/24315749/2026-12-9), [파이널 판타지 XIV 일본어 패치노트](https://jp.finalfantasyxiv.com/lodestone/topics/detail/93e0209ee311f3a2ea55d605c2c8b447e9637bad), [원신 중국어 업데이트 안내](https://ys.mihoyo.com/main/news/detail/166392)를 참고할 수 있다. 각 모드의 기능과 수치에 관한 근거는 해당 모드의 원문과 구현에서 확인한다.

번역에 앞서 언어별 공식 패치 노트와 해당 분야의 문서에서 표현을 확인한다. [2026년 12월 검토에 사용한 자료와 적용 사례](changelog-translation-review.md)를 참고한다. 번역을 갱신할 때는 이전에 교정한 문장을 보존하고, 각 후보를 영어 원문과 직접 연결한다. 목록에서 한 줄이 빠졌을 때 다음 번역이 앞 문장에 들어가지 않도록 한다.

`node scripts/build.mjs --strict-changelogs`로 누락된 번역, 다른 언어의 문자 혼입, URL, 숫자, 코드, 일부 단축키와 고유명사, 여러 줄 목록의 항목 수를 검사한다. 빌드 후 `node scripts/verify-changelog-localization.mjs`로 모든 언어의 배포용 본문과 버전별 원문을 대조한다. 이 검사는 문장의 의미나 자연스러움을 판정하지 않는다. `npm run verify:changelogs`로 화면과 원문 전환을 점검한다.

## 이번 정리

기존 일반 릴리스 안내는 원본을 보존하고 `hiddenNav: true`로 공개 번들·메뉴·검색에서 제외했다. 연결된 문서의 링크는 해당 과거 CurseForge 파일 또는 새 공개 체인지로그로 바꿨다. MWENT의 과거 실제 카드 비교 자료는 유지하고, 별도 0.1.5 작업본 안내는 공개 목록에서 제외했다.

최초 확인 근거는 [공개 업로드 인덱스](evidence/changelogs-20261105/curseforge-files.json)와 [최신 공개 파일 정보·릴리스 노트](evidence/changelogs-20261105/published-release-notes.json)에 보존한다. 2026-11-06에는 확인 목록의 공개 파일 189개를 재조회해 모드 버전 105개의 원문을 `content/changelogs/<product>/<version>.json`에 보관했다. 모드별 체인지로그 원본 폴더는 이번 문서 작업으로 수정하지 않았다.

- 2026-12-20자 코블몬 에디터 0.3.5 작성자 기록의 간호순 회복 액션과 사용자 지정 대화 2개 항목을 Fabric과 NeoForge 1.21.1에 공통으로 표시한다.

- 2026-12-13자 DW 0.3.6 작성자 기록은 Fabric과 NeoForge 1.21.1에만 추가 1건과 수정 3건을 표시한다. Forge 1.20.1은 변경이 없어 0.3.5 기록을 유지한다.

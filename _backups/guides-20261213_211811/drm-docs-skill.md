---
name: drm-docs-skill
description: Write, edit, review, and maintain the DRM documentation site in C:\Users\hodu3\Desktop\[DOCHI] DOCS. Use when Codex works on DRM wiki/docs content, multilingual changelog localization, translation audits, Korean or English Markdown docs, site navigation, wiki mod cards/logos, social links, page navigation UI, docs build scripts, or when translating source-checked DRM mod behavior from C:\Users\hodu3\Desktop\[FORGE] DRM into user-friendly documentation.
---

# DRM Docs Skill

## Test instance launch limits (2026-11-08)

- 이 스킬의 모든 Dochi 모드 작업에 적용하며, 아래 본문과 연결 문서의 런타임/GUI/서버 검증 체크리스트보다 우선한다. 테스트용 Minecraft 인스턴스 남발을 금지하고 사용자 PC의 응답성을 최우선으로 지킨다.
- 기본 검증은 소스/JSON/리소스/JAR 검사, 필요한 빌드와 게임을 기동하지 않는 경량 검사다. 필요한 테스트 실행은 사용자의 2026-11-08 사전 허가와 공통 규칙의 30초 안내 절차를 따른다. 실행 내용을 알린 뒤 30초 동안 중단·거절·보류나 범위 변경 답변이 없으면 기존 제한 안에서 진행한다. 별도의 필수 사용자 승인이나 샌드박스·도구 승인은 실제 응답·승인을 기다린다.
- 허용된 실행도 한 번에 하나만 짧게 진행한다. 기존 테스트 프로세스/메모리를 먼저 확인하고, 다른 채팅·에이전트·로더와 중복/병렬 실행하지 않는다. 명시적으로 요청된 멀티플레이 검증에만 필요한 최소 조합을 사용한다. 결과를 얻으면 이 작업에서 시작한 프로세스만 종료하며 사용자 게임과 다른 작업은 건드리지 않는다.
- runClient/runServer/runGameTestServer, headless/통합 서버와 자동 기동하는 build/check/래퍼도 같은 제한을 따른다. 반복 실행·재시도 루프·스크린샷만을 위한 새 기동을 금지한다. 부하·멈춤·메모리 부족·타임아웃 시 소유 테스트를 정리하고 자동 재실행을 중단한다. 힙/worker/인스턴스 수를 임의로 늘리지 않는다.
- 세부 실행·종료·재검증 범위는 [공통 테스트 인스턴스 실행 제한](../dochi-modding-common/SKILL.md#test-instance-launch-limits-2026-11-08)을 따른다. 기존의 구체적인 실행 허가는 유지하고 불필요한 확인 질문을 반복하지 않는다.

## 작업 완료 시 모드별 체인지로그

- 작업 완료 후 최종 보고 전에, 워크스페이스 기록과 별도로 `C:/Users/hodu3/Desktop/[LOG] Change Log/<모드>/<버전>.md`를 갱신한다. 모드별 폴더·버전별 파일을 사용하며, 짧은 영문 작성과 분류는 [체인지로그 작성 스킬](../dochi-changelog/SKILL.md), 완료 기록은 [공통 규칙](../dochi-modding-common/SKILL.md#completion-changelog)을 따른다.

## Fabric Loader packaging: never bundle the loader

- 도치 모드·애드온의 배포 JAR에 Fabric Loader(`net.fabricmc:fabric-loader`) 자체를 내장하지 않는다. `include`/Jar-in-Jar/Shadow(shading·relocation)/fat JAR 및 로더 구현 클래스 복사도 금지한다. 모든 Minecraft 버전·로더 대상에 [공통 Fabric Loader 패키징 규칙](../dochi-modding-common/SKILL.md#fabric-loader-packaging-never-bundle-the-loader)을 적용한다.

## Dependency compatibility: no unverified version gates

- Never impose or raise a static dependency minimum/maximum/exact version from the latest release or compile JAR alone. Before restricting compatibility, prove the actual required API/protocol incompatibility with real artifacts on the target Minecraft/loader; a successful latest-version build is insufficient.
- Preserve compatible older versions and existing required/optional dependency ownership. Separate reproducible build pins from runtime bounds; distinguish tested working, tested broken and untested versions. Do not force a core/addon upgrade without concrete evidence.
- Apply the [shared Dochi dependency compatibility rule](../dochi-modding-common/SKILL.md#dependency-compatibility-no-unverified-version-gates).

## Core Paths

- Docs repo: `C:\Users\hodu3\Desktop\[DOCHI] DOCS`
- DRM mod source: `C:\Users\hodu3\Desktop\[FORGE] DRM`
- User direction notes: `C:\Users\hodu3\Desktop\합본.md`
- Required backup folder: `C:\Users\hodu3\Desktop\[DOCHI] DOCS\_backups`
- Mod logo source folder: `C:\Users\hodu3\Desktop\[DOCHI] DOCS\_modLogo`

PowerShell treats `[` and `]` as wildcard characters in some commands. Use `-LiteralPath`, or resolve the path first:

```powershell
$root = (Resolve-Path -LiteralPath 'C:\Users\hodu3\Desktop\[DOCHI] DOCS').Path
Set-Location -LiteralPath $root
```

## Required Workflow

1. Read the relevant docs files and, when available, `합본.md` before editing.
2. Create a timestamped backup under `_backups` before changing files. Copy only the files/folders needed for the task unless the user asks for a full backup.
3. Verify unstable or implementation-specific facts against the DRM mod source, not memory. Use `rg` first and exclude noisy folders such as `backups`, `_backups`, and `build`.
4. Edit the smallest relevant set of files with `apply_patch`.
5. Run `npm.cmd run build` from the docs repo with `Set-Location -LiteralPath`.
6. If site UI changed, keep or start the local preview server and provide the URL. Use visual/browser verification when the browser is available; otherwise report that visual verification was unavailable and rely on build/static checks.
7. Report changed files, backup path, build result, and any remaining risk.

## 공개 체인지로그 번역과 검수

- DOCS 번역은 `content/changelogs`의 영어 원문과 `content/changelog-translations/<locale>.json`을 대조한다. 번역 교정만으로 모드 버전을 올리거나 [LOG] Change Log에 게임 변경을 만들어 넣지 않는다. 자세한 기준은 저장소의 `docs/changelog-workflow.md`에서 확인한다.
- 대규모 번역이나 전수검수는 편집 전에 해당 언어권의 실제 게임 패치노트, 소프트웨어 UI 문서, 필요한 분야별 용례를 조사한다. 모드 고유 동작은 같은 버전의 가이드와 언어 키로 확인한다. 외부 자료는 표현의 근거로 쓰고 원문의 조건을 바꾸지 않는다.
- 항목이 표시되는 모드·버전·로더와 자리표시자 내용을 먼저 파악한다. 영어 어순을 그대로 따라가지 말고 누가 어떤 상황에서 무엇을 하는지 적는다. 고정값과 버그 수정을 뜻하는 fixed, 명중 후 무적 시간과 재도전 대기시간을 뜻하는 cooldown처럼 기능별로 구분한다.
- 전수조사 요청에서는 모든 대상 언어의 모든 항목을 원문과 짝지어 확인한다. 새 후보는 별도로 비교하고 기존 교정본을 보호한다. 누락된 문장, 부정과 예외, 숫자·단위, 단축키, 파일 경로, 잘못 섞인 문자, 같은 번역으로 뭉개진 서로 다른 문장도 확인한다.
- `node scripts/build.mjs --strict-changelogs`와 `npm.cmd run verify:changelogs`를 실행하고, 수정한 문장의 실제 빌드 결과와 원문 전환을 확인한다. 자동 대조 수, 변경 수, 직접 확인한 범위, 남은 불확실성을 따로 보고한다. 기술 검증 통과만으로 문체 검수를 완료 처리하지 않는다.

## Documentation Style

- Separate creator/editor screens from player/runtime screens. Always say whether a GUI is an editor tool, a GUI Maker layout, or an in-game runtime screen.
- Prefer practical authoring instructions before JSON internals. Mark JSON structure sections as reference-only so readers do not feel they must memorize fields.
- Use source-confirmed wording. If source and user wording differ, preserve the user intent while avoiding false claims.
- Keep Korean docs natural and direct. Use English UI labels exactly when they are in the mod UI, such as `Save As`, `Dialogue Editor`, `NPC Shop`, `Screen Editor`.
- Avoid obvious filler such as telling users JSON is UTF-8 unless it affects a real workflow.
- Use concrete paths and folder examples for storage behavior.
- Explain default files as protected templates. Tell users to use `Save As` when customizing defaults.

## DRM Facts To Recheck

Use these as search anchors, but still confirm in the current source before relying on them:

- `DochiEditorPaths.java`: official data root is `config/dochi_rpg_maker`.
- `ServerJsonStorage.java`: server JSON kinds and protected default behavior.
- `DochiRpgMakerApi.java`: editor IDs, JSON domains, GUI components, condition/action registrations.
- `DialogueDocument.java`: dialogue document size and dialogue JSON structure.
- `ShopDocument.java`: NPC shop schema, trade modes, size limit, item/sell item normalization.
- `DialogueRuntimeSupport.java`: condition/action runtime behavior such as `stored`.
- `NpcShopEditorScreen.java`, `NpcShopRuntimeScreen.java`, `GuiMakerScreen.java`: editor/runtime UI behavior.

Important known wording choices:

- Treat CustomNPCs as required for the CustomNPCs NPC dialogue/shop workflow. Do not say the whole mod is always hard-required unless source confirms `mandatory=true`.
- Describe `stored` conditions as CustomNPCs script storeddata-oriented behavior for script users, not generic DRM persistent data.
- Dialogue and shop runtime documents have 1 MB buffer limits; server JSON packets may have a different limit.

## Content Areas

- Quick start: explain how to open the editor selection UI, where the core item is found, and what folders are created.
- Paths: document `config/dochi_rpg_maker` and each domain folder by what it stores.
- Dialogue docs: emphasize that one dialogue set is a folder, `start` is the single entry/router node, and general nodes are the visible dialogue scenes.
- Conditions/actions: explain user-facing behavior, not raw JSON unless it is a reference page.
- NPC Shop docs: distinguish NPC Shop editor lists from the player runtime shop GUI; explain `items`, `sellItems`, stock, NBT, currency, and GUI links.
- GUI Maker docs: explain `Screen Editor`, canvas, inspector, components, and which runtime data each component displays.
- Home/wiki mod list: keep it data-driven through `site.config.json` `wikiMods`; logos come from `_modLogo` and build to `dist/assets/mod-logos`.
- Page navigation: keep page count and previous/next navigation unified and easy to locate.

## Site Structure

- Markdown content lives in `content/<locale>/*.md`.
- Site config lives in `site.config.json`.
- Home, sidebar, page rendering, social links, and doc navigation live in `src/app.js`.
- Styling lives in `src/styles.css`.
- Build logic lives in `scripts/build.mjs`.
- Local dev server lives in `scripts/dev-server.mjs`; preview server lives in `scripts/preview-server.mjs`.

## Validation Commands

Use PowerShell-safe commands:

```powershell
$root = (Resolve-Path -LiteralPath 'C:\Users\hodu3\Desktop\[DOCHI] DOCS').Path
Set-Location -LiteralPath $root
npm.cmd run build
git status --short
```

For source fact checks:

```powershell
rg -n --glob '!backups/**' --glob '!_backups/**' --glob '!build/**' -S 'search term' 'C:\Users\hodu3\Desktop\[FORGE] DRM\src'
```
## 작업 종료 시 임시 산출물 정리

- 도치 모드 관련 작업을 마치기 전에 이번 작업에서 만든 불필요한 임시 파일과 폴더를 실제로 삭제한다. 일회성 편집·변환 스크립트, 임시 추출물, 실패한 중간 산출물, 생성한 테스트 월드·테스트 인스턴스와 더 이상 필요 없는 중복 복사본을 쌓아 두지 않는다.
- 일회성 자료는 처음부터 해당 로더의 build/task/<작업명> 같은 제한된 작업 폴더에 모은다. 필요한 최종 로그·화면·검증 결과를 남긴 뒤 임시 자료를 정리한다. 재현 가능한 검증 코드, 최종 배포물, 실제 복구에 필요한 백업은 보존하며 백업을 무제한 중복 생성하지 않는다.
- 삭제 전 절대 경로와 소유 용도를 확인하고 지정 작업 루트 안의 대상만 LiteralPath로 삭제한다. 사용자 월드·설정·자산·저장 데이터, 다른 작업의 파일과 유효한 공용 의존성·빌드 캐시는 임시 파일로 취급하지 않는다. 출처가 불명확한 기존 자료는 일괄 삭제하지 않는다.
- 검증은 변경된 실제 동작과 결과를 확인하는 데 집중한다. 실패 수정이나 새 변경 등 근거 없이 같은 회귀 테스트를 반복하지 않는다. 종료 보고에 정리 여부와 남겨야 했던 자료를 간단히 기록한다.

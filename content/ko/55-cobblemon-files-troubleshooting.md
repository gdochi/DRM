---
title: 파일과 문제 해결
slug: cobblemon-files-troubleshooting
order: 590
description: 현재 저장 경로, 스키마, 원본 추적, 상호작용과 운영 점검입니다.
product: drm-cobblemon-editor
category: 운영
section: operations
status: Draft
version: Fabric / NeoForge 0.3.3
audience: 서버 운영자와 콘텐츠 배포자
tags:
  - paths
  - troubleshooting
  - release
---

운영자 또는 크리에이티브에서 `/dce`를 실행하거나 크리에이티브 탭의 **DCE Core**(`dochi_cobblemon_editor:dce_core`)를 사용합니다. DCE에는 전용 코어가 들어 있습니다. 기존 DRM 스포너·아이템과 DRM을 통한 DNPC 연결에는 해당 모드를 함께 설치합니다.

[최신 설치 안내](#drm-cobblemon-editor/cobblemon-editor-setup) · [DCE 스포너로 NPC·포켓몬 소환과 풀숲 조우 만들기](#drm-cobblemon-editor/cobblemon-dce-spawner) · [코블바이크 탑승·설치·성능 편집](#drm-cobblemon-editor/cobblemon-cobblebike) · [코블폰 연락처와 통화](#drm-cobblemon-editor/cobblemon-phone)

## 저장한 파일과 NPC 연결부터 확인하기

**Save As는 서버 파일 저장, NPC Apply는 월드의 NPC에 역할을 붙이는 단계**입니다. 파일은 만들었는데 NPC가 그대로라면 연결한 역할·파일 경로를 먼저 확인하세요. Trainer는 [NPC Apply의 vs Trainer](#drm-cobblemon-editor/cobblemon-trainer-editor)에서 적용하고, Starter Selector처럼 자체 Apply to NPC가 있는 역할은 그 버튼을 사용합니다.

![custom/village_starters.json을 저장한 실제 Starter Selector.](assets/media/guides/cobble-029-neo1211/cobble-starter-save.png "Cobblemon Editor 0.2.9 / NeoForge 1.21.1. 왼쪽 Current File과 아래 Saved 응답이 파일 저장을 확인해 줍니다. 이 파일은 starter_selectors 폴더에 저장하며 Trainer 파일의 폴더와 다릅니다.")

## 저장 경로

모든 기준 경로는 `config/dochi_rpg_maker`입니다.

| 경로 | 데이터 |
| --- | --- |
| `cobblemon/trainers/` | Trainer 문서 |
| `cobblemon/pokemon_itself/` | Pokemon Itself 문서와 외형 |
| `cobblemon/battle_presentations/` | 전투 전 연출 |
| `cobblemon/pokemarts/` | Sales/Trade/Auction 문서 |
| `cobblemon/nurse_joy/` | Nurse Joy 문서 |
| `cobblemon/starter_selectors/` | Starter Selector 문서 |
| `cobblemon/entity_clones/` | 애드온 Clone Library 호환 클론 |
| `npc_spawner/entity_clones/` | 최신 DRM Core NPC Spawner 클론 |
| `gui/` | PokéMart·Starter Selector 등 플레이 GUI 배치 |
| `cobblemon/_migration_backups/` | 기본 파일 자동 마이그레이션 백업 |

`Save As`에는 현재 도메인 안의 상대 경로를 입력합니다. Trainer에서 `custom/gym/leader.json`을 저장하면 실제 파일은 다음 위치입니다.

```text
config/dochi_rpg_maker/cobblemon/trainers/custom/gym/leader.json
```

절대 경로나 `../`로 다른 폴더를 가리키지 마세요.

## 기본 파일 보호

기본값과 샘플은 출발용 템플릿입니다. 애드온은 없는 파일을 설치하고, 알려진 원본과 정확히 같은 구버전 기본 파일만 안전하게 업그레이드할 수 있습니다. 수정된 사용자 파일은 자동 교체하지 않습니다.

업그레이드 전 원본은 다음과 같은 폴더에 보관됩니다.

```text
config/dochi_rpg_maker/cobblemon/_migration_backups/canonical_defaults_<timestamp>/
```

:::warning Save As 사용
기본 파일을 직접 운영 원본으로 쓰지 말고 `custom/` 아래 새 파일로 저장하세요. 업데이트 파일과 사용자 콘텐츠가 섞이지 않아 복구와 비교가 쉬워집니다.
:::

## Save, Apply와 원본 추적

| 작업 | 바뀌는 것 |
| --- | --- |
| `Save` / `Save As` | 서버 JSON 파일 |
| 최초 `Apply` | NPC의 역할, 원본 경로, 적용할 때 보관한 설정 |
| 같은 경로에 다시 Save | 다음 플레이 요청에서 최신 원본 사용 |
| `/drm reload` | 외부 파일 변경과 서버 캐시 새로고침 |

Trainer, Pokemon Itself, PokéMart, Nurse Joy, Starter Selector는 파일 기반 Apply에서 기본적으로 원본을 추적합니다. 원본이 없거나 잘못되면 적용 당시 복사본으로 안전하게 대체합니다.

다시 Apply해야 하는 경우:

- 원본 경로를 다른 파일로 변경
- 적용 역할 변경
- Nurse Joy 치료기 같은 NPC별 연결을 새로 구성
- Follow Source가 아닌 Snapshot 클론 사용
- 파일이 아닌 임시 초안을 적용

## 상호작용 우선순위

NPC를 편집할 때는 코어를 들고, 대화·상점·배틀을 이용할 때는 양손을 비우고 우클릭합니다.

| 순서 | 상태 | 결과 |
| --- | --- | --- |
| 1 | 현재 라운드의 동적 Trainer Dialogue Set | 해당 플레이어의 라운드 대화 열기 |
| 2 | Nurse Joy | 전용 제한형 대화 열기 |
| 3 | Starter Selector | 전용 제한형 대화 또는 선택 화면 열기 |
| 4 | DRM Dialogue / NPC Shop | DRM Core의 일반 상호작용 |
| 5 | PokéMart | 역할별 상점 화면 |
| 6 | Trainer / Pokemon Itself | 배틀 확인 또는 전투 흐름 |

DRM Core 대화/상점과 Nurse Joy·Starter Selector를 함께 적용한 NPC는 일반 클릭을 Core가 소유하고 Shift+우클릭으로 전용 역할에 접근할 수 있습니다. 역할 조합과 등록 순서에 따라 실제 안내가 필요하므로 통합 NPC는 반드시 게임 안에서 시험하세요.

## 자주 발생하는 문제

### 파일을 저장했는데 NPC가 옛 설정을 사용함

1. NPC가 추적하는 원본 경로와 편집한 파일이 같은지 확인합니다.
2. 창을 닫고 NPC에게 다시 말을 걸거나 새 전투를 요청합니다.
3. 서버 밖에서 고쳤다면 `/drm reload`를 실행합니다.
4. 파일에 오류가 있으면 이전 설정이 열릴 수 있으므로 저장 오류 메시지를 확인합니다.
5. Snapshot 클론인지 확인합니다.

### Load 목록에 파일이 없음

- 올바른 도메인 폴더에 있는지 확인합니다.
- 파일 확장자가 `.json`인지 확인합니다.
- 경로에 `..`, 절대 경로, 허용되지 않은 문자가 없는지 확인합니다.
- 서버에서 파일을 추가했다면 `/drm reload` 후 다시 엽니다.

### 전투가 열리지 않음

- 양손을 비웁니다.
- Trainer/Pokemon Itself의 `Enabled`를 확인합니다.
- 플레이어의 전투 가능한 Cobblemon 파티를 확인합니다.
- 현재 라운드 Conditions와 Encounter Policy를 확인합니다.
- Vision/Radius NPC를 Interaction처럼 수동 클릭하고 있지 않은지 확인합니다.
- DRM 대화, PokéMart, Nurse Joy, Starter Selector가 클릭을 소유하는지 확인합니다.

### RCT AI가 대체됨

- RCT API 0.15.1-beta 이상을 설치합니다.
- 서버와 클라이언트의 버전을 맞춥니다.
- RCT 엔진은 DRM Trainer Items와 기믹 계획을 사용하지 않는다는 점을 확인합니다.

### 배틀 아이템이나 기믹을 쓰지 않음

- AI 엔진이 `DRM Strategy`인지 확인합니다.
- Trainer Items가 현재 라운드에 있는지 확인합니다.
- 기믹 키 아이템이 General Inventory에 있는지 확인합니다.
- 포켓몬의 지닌 도구, Tera Type, Dynamax Level, GMax Factor를 확인합니다.
- Mega Showdown이 서버와 클라이언트에 설치됐는지 확인합니다.

### After Action이 실행되지 않음

- `When`이 실제 결과와 맞는지 확인합니다.
- Chance, All/One Random, 반복 정책을 확인합니다.
- 현재 라운드의 액션을 편집했는지 확인합니다.
- FTB Quests·통화 공급자 같은 선택 설치을 확인합니다.
- 실패 액션은 다음 배틀 요청에서 재시도되므로 서버 로그와 보류 상태를 확인합니다.

### Nurse Joy가 치료하지 않음

- 치료기 링크와 1–16블록 최대 거리를 확인합니다.
- 치료기 옆 안전한 이동 공간을 확보합니다.
- 플레이어가 12블록 안이고 배틀 중이 아닌지 확인합니다.
- 치료기가 충전·사용 가능하며 다른 치료 중이 아닌지 확인합니다.

### Starter가 지급되지 않음

- 옵션 조건과 Open 조건을 확인합니다.
- 60초 세션이 만료되지 않았는지 확인합니다.
- Species와 포켓몬 필드 ID를 확인합니다.
- 파티와 PC가 모두 포켓몬을 받을 수 있는지 확인합니다.

### 스포너가 배틀 중 NPC를 지우지 않음

정상 보호 동작입니다. Cobblemon 배틀이 예약된 NPC는 전투 종료와 예약 해제 뒤에 `Remove Inactive` 또는 정리 정책을 처리합니다.

## 백업 범위

콘텐츠와 운영 상태를 모두 복구하려면 다음을 함께 백업합니다.

- `config/dochi_rpg_maker/`
- 월드 저장 전체
- 서버 `mods/` 버전 목록
- 데이터팩과 리소스팩

JSON만 백업하면 PokéMart 재고·경매, 플레이어별 Trainer 진행도, Encounter Policy의 전역 상태 같은 월드 데이터는 복구되지 않습니다.

## 배포 전 점검

1. 새 테스트 월드에서 기본 문서 설치를 확인합니다.
2. 모든 사용자 문서가 `custom/` 아래에 있는지 확인합니다.
3. Trainer와 Pokemon Itself의 모든 라운드를 완료해 봅니다.
4. win/loss/flee/battle_end 액션을 각각 시험합니다.
5. 선택 모드를 설치한 구성과 뺀 구성을 구분합니다.
6. Nurse Joy 치료기 파손·재연결을 시험합니다.
7. Starter를 파티 만석 상태에서 시험합니다.
8. Clone Follow Source와 Snapshot 차이를 확인합니다.
9. 스포너 NPC가 배틀 중 제거되지 않는지 확인합니다.
10. 서버 재시작 뒤 재고, 경매, 진행도, 스포너 상태를 확인합니다.

## 트레이너 ID와 퀘스트 백업

`cobblemon/trainer_registry.json`과 `cobblemon/trainer_registry.initialized`는 트레이너 ID 연결을 보관합니다. 트레이너 프로필, 퀘스트 팩, 월드 플레이어 진행도와 함께 백업하세요. 파일 이름이나 NPC 이름만 같게 만드는 것으로 같은 트레이너가 되지는 않습니다.

현재 Trainer/Pokemon Itself 코덱은 스키마 23입니다. 이전 문서는 호환 변환으로 읽고, 트레이너 ID가 없던 문서는 미연결 상태에서 시작합니다. 직접 스키마 번호만 바꾸지 말고 에디터에서 ID를 연결하세요.

## 일반 인벤토리 데이터 확인

`My Inventory` 복사 후 저장·다시 불러오기에서 아이템 이름과 커스텀 데이터를 확인하세요. 수량만 바꿨는데 이름·인챈트·데이터가 사라진다면 일반 Item ID로 새 항목을 만든 것인지 확인하고 원본 스택에서 다시 선택합니다. 잘못된 데이터 또는 크기 제한으로 복사가 거부된 항목은 문서에 추가되지 않습니다.

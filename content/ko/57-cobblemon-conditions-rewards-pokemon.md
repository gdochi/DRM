---
title: 조건, After Actions와 Pokemon Itself
slug: cobblemon-conditions-rewards-pokemon
order: 522
description: 라운드 조건, 결과별 전투 후 액션, 실패 재시도와 Pokemon Itself입니다.
product: drm-cobblemon-editor
category: Cobblemon Editor
section: trainer
status: Draft
version: Fabric / NeoForge 0.3.3
audience: 조건부 전투와 결과 처리를 설계하는 제작자
tags:
  - conditions
  - after-actions
  - pokemon-itself
---

## 어느 라운드의 조건과 보상인지 먼저 확인하기

**Battle Config → Conditions**에서 위쪽 라운드 번호를 확인하고 **Add**로 조건을 넣습니다. **All (AND)**는 모두 만족해야 하는 묶음입니다.

![라운드 1의 Conditions 목록과 All AND.](assets/media/guides/cobble-029-neo1211/cobble-conditions.png "Cobblemon Editor 0.2.9 / NeoForge 1.21.1 영문 화면. 다른 라운드로 옮겼다면 상단 Editing 표시를 다시 확인합니다.")

![After Actions의 Action mode와 Run policy.](assets/media/guides/cobble-029-neo1211/cobble-after-actions.png "After Actions에서 Action mode는 실행 순서, Run policy는 반복 실행 정책입니다. 대화를 끝낸 뒤 보상을 주려면 기본 All에서 Sequential로 바꾸고 대화 뒤에 보상 액션을 둡니다.")

## 대화 후 순차 보상

대화 완료를 기다린 뒤 다음 보상을 지급하려면 Trainer Editor의 Action Mode를 Sequential로 설정합니다. 라운드당 대화는 한 개이며 취소·접속 종료 후에는 후속 지급을 중단합니다. 재접속·서버 재시작 뒤 NPC와 다시 상호작용해 남은 액션을 이어갑니다. [설정 순서](#drm-cobblemon-editor/cobblemon-trainer-editor)를 확인하세요.

## 라운드별 데이터

Conditions와 After Actions는 문서 전체 공용이 아니라 현재 라운드의 데이터입니다.

- 라운드당 조건 최대 32개
- 라운드당 After Action 최대 32개
- 행 드래그로 순서 변경
- `Duplicate Round`는 조건과 액션까지 복제
- Pokemon Itself도 같은 라운드 조건과 액션 사용

UI 탭 이름이 `Rewards`로 보이더라도 현재 버전의 실제 의미는 승리 보상에 한정되지 않는 `After Actions`입니다.

## Conditions

| Type | 검사 내용 |
| --- | --- |
| `tag` | 플레이어 태그 보유 또는 미보유 |
| `item` | 아이템 ID와 수량 |
| `stored` | CustomNPCs 스크립트 `storeddata` 지향 키/값 |
| `advancement` | 발전과제 완료 여부 |
| `cobblemon_party` | 파티의 종, 타입, 레벨 등 |
| `ftb_quest` | FTB Quest 완료 여부 |
| `ftb_task` | FTB Task 완료 여부 |

FTB Quests가 설치되지 않았을 때 FTB 조건은 충족되지 않습니다. 선택 모드에 의존하는 조건은 배포 서버와 클라이언트의 모드 구성을 함께 기록하세요.

### 조건 그룹

- `All`: 모든 조건이 참이어야 통과
- `Any`: 하나 이상 참이면 통과
- 각 행의 `Invert`: 해당 조건 결과를 반전

아이템 조건은 검사만 하며 소비하지 않습니다. 전투 뒤 회수하려면 `item` After Action의 `take`를 사용합니다.

:::note stored의 용도
`stored`는 일반 JSON 파일 경로나 임의 DRM 내부 키를 읽는 기능이 아닙니다. CustomNPCs 스크립트에서 사용하는 플레이어 storeddata 중심의 연동 기능입니다. 새 콘텐츠에서 단순 진행 플래그가 필요하면 태그를 우선 고려하세요.
:::

## Cobblemon Party 조건

파티 조건은 서버의 실제 Cobblemon 파티를 검사합니다. 사용 가능한 필드 조합은 에디터에서 선택하고, 종·타입 같은 ID는 현재 Cobblemon 목록를 따릅니다.

예시:

- 특정 종을 파티에 보유해야 입장
- 일정 레벨 이상의 포켓몬이 있어야 도전
- 특정 타입을 가진 파티원 요구
- 조건 반전으로 특정 종을 가진 플레이어 제외

조건을 통과해도 실제로 배틀 가능한 포켓몬이 한 마리 이상 있어야 전투가 시작됩니다.

## After Action 실행 시점

각 액션의 `When`을 설정합니다.

| When | 실행 시점 |
| --- | --- |
| `win` | 플레이어 승리 |
| `loss` | 플레이어 패배 |
| `flee` | 전투 도주 |
| `battle_end` | 결과와 관계없이 전투가 종료됨 |

한 결과에서 `battle_end`와 구체적인 결과가 모두 맞으면 각각의 액션이 실행될 수 있습니다. 중복 지급을 피하려면 같은 효과를 두 시점에 동시에 넣지 마세요.

## 액션 종류

| Type | 동작 |
| --- | --- |
| `item` | 아이템 지급 또는 회수 |
| `tag` | 태그 추가 또는 제거 |
| `stored` | CustomNPCs storeddata 값 설정·변경 |
| `command` | 서버 명령 실행 |
| `advancement` | 발전과제 부여 또는 회수 |
| `currency` | DRM/CobbleDollars 등 등록 통화 변경 |
| `cobblemon_give` | 설정한 포켓몬 지급 |
| `ftb_complete_quest` | FTB Quest 완료 |
| `ftb_complete_task` | FTB Task 완료 |
| `npc_hide` | 비종료 액션 처리 뒤 NPC 숨김 |
| `npc_despawn` | 비종료 액션 처리 뒤 NPC 제거 |

명령 액션은 강한 서버 권한으로 실행됩니다. 플레이어가 조작할 수 있는 문자열을 이어 붙이지 말고 테스트 서버 로그와 실제 결과를 함께 확인하세요.

## 선택과 반복 정책

| 설정 | 동작 |
| --- | --- |
| `All` | 조건과 Chance를 통과한 모든 액션 실행 |
| `One Random` | Chance를 통과한 후보 중 하나 실행 |
| `Every Clear` | 결과가 맞을 때마다 판정 |
| `First Clear` | 첫 클리어 흐름에서만 판정 |
| `Once Per Round` | 해당 라운드에서 실제 성공한 기록이 없을 때만 판정 |

`One Random`은 각 항목의 Chance를 먼저 통과시킨 뒤 후보 중 하나를 고릅니다. 후보가 없으면 아무 액션도 실행하지 않습니다.

## 실패 보류와 재시도

FTB 완료, 화폐, 아이템처럼 외부 상태 때문에 액션 실행이 실패할 수 있습니다. 현재 버전은 실패한 전투 후 액션을 보류하고, 같은 플레이어가 다음 배틀 요청을 보낼 때 먼저 재시도합니다.

- 실패를 성공으로 기록하지 않습니다.
- NPC 숨김·제거는 일반 액션이 성공한 뒤 마지막에 처리합니다.
- 선택 모드가 빠진 상태로 계속 재시도되지 않도록 배포 의존성을 확인합니다.
- 재시도될 수 있는 액션은 중복 실행에 안전한 구성을 사용합니다.

## Pokemon Itself

Pokemon Itself는 포켓몬 한 마리와 Cobblemon PVE 전투를 만들고 같은 데이터를 CustomNPCs NPC 외형에도 사용합니다.

### Trainer와 다른 점

- 각 라운드에 포켓몬 한 마리만 사용
- Trainer AI, Trainer Items, Trainer Gimmick은 사용하지 않음
- 포켓몬 Appearance를 함께 저장
- 전투 중 임시 Cobblemon 포켓몬을 만들고 NPC를 숨겼다가 복구

### 공통으로 지원하는 것

- 최대 16라운드와 재대전 진행
- Conditions와 After Actions
- Battle Config와 Encounter Policy
- Interaction, Vision, Radius 조우
- IV/EV, Tera Type, Dynamax Level, GMax Factor 같은 포켓몬 데이터

### 외형

종, 폼, Aspects와 함께 Scale, Pose, Animation, Shining을 설정합니다. `Apply`하면 문서 외형을 NPC에 구성합니다. 파일 기반 연결은 최신 문서를 추적하지만, 별도 외형 도구로 NPC만 바꾼 값은 다음 문서 해석과 충돌할 수 있으므로 외형의 기준 소스를 하나로 정하세요.

## 테스트 체크리스트

1. 조건 그룹을 비운 상태와 각 조건을 만족/불만족한 상태로 시험합니다.
2. win, loss, flee, battle_end를 각각 발생시킵니다.
3. Once Per Round와 First Clear를 반복 전투로 확인합니다.
4. FTB Quests 또는 통화 모드를 뺀 테스트에서 실패가 보류되는지 확인합니다.
5. Pokemon Itself의 두 번째 라운드가 진행도에 따라 바뀌는지 확인합니다.
6. npc_hide/despawn이 다른 액션보다 먼저 실행되지 않는지 확인합니다.

## 화폐 After Action

`currency` 액션에서 DRM 화폐 또는 CobbleDollars를 선택하고 `add`, `take`, `set`을 정합니다. `set`은 잔액을 지정 값으로 바꾸며 0도 허용합니다. 음수·잘못된 금액과 사용할 수 없는 공급자는 실패로 처리됩니다. CobbleDollars는 선택 연동이며 설치하지 않은 서버에서는 해당 보상을 지급할 수 없습니다.

## 커스텀 아이템 보상과 포기 결과

애프터 액션 → 아이템 → 찾기에서 `아이템 목록` 또는 `내 인벤토리`를 선택합니다. 인벤토리 스택은 원본을 소비하지 않고 이름·설명·인챈트·손상도·커스텀 데이터를 복사합니다. 지급 개수는 복사한 스택 수량이 아니라 액션의 수량을 따릅니다. `Clear saved item data`는 저장 컴포넌트만 제거하고 아이템 ID와 수량을 유지합니다.

데이터를 가진 아이템 회수는 ID와 컴포넌트가 모두 같은 스택을 대상으로 하며 총량 부족 시 일부만 먼저 소비하지 않습니다. 참고용 JSON 필드는 `itemComponentsSnbt`입니다. 트레이너 배틀에서 플레이어가 포기한 뒤 확정된 패배는 `flee`, 일반 패배는 `loss`입니다. 보상 트리거를 따로 설정하세요.

## 배틀 후 DRM 대화

애프터 액션에서 **배틀 후 대화 열기**를 고르고 🔍로 대화 세트를 지정합니다. 승리·패배·도주·포획·종료 조건, 확률과 반복 정책을 다른 액션처럼 설정합니다. DNPC 트레이너에서도 사용하며 전투 잠금·복귀가 끝난 뒤 대화를 엽니다. 그 대화에 `go_battle`을 넣을 필요는 없습니다. 실행하지 못한 액션은 기존 미실행 액션 저장·재시도 흐름을 사용합니다.

## 배틀 결과로 DRM 퀘스트 진행하기

**Battle Config → After Actions**에서 승리 등 발동할 배틀 결과를 정한 뒤 **Complete DRM Quest** 또는 **Complete DRM Objective**를 추가합니다. 🔍에서 서버에 저장한 퀘스트를 고르고, 개별 목표를 완료하는 액션이면 해당 퀘스트의 목표도 고릅니다. 저장 뒤 그 트레이너와 배틀하고 DRM 퀘스트 저널의 진행을 확인합니다. 이 두 보상은 DRM 퀘스트를 사용하는 서버에서 설정합니다.

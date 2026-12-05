---
title: DCE 스포너로 NPC·포켓몬 소환과 풀숲 조우 만들기
slug: cobblemon-dce-spawner
order: 568
description: 트레이너 소환·발동 조건·개체 관리와 야생 포켓몬 소환·풀숲 배틀을 설정합니다.
product: drm-cobblemon-editor
section: world-tools
category: DCE Spawner
status: Guide
version: Fabric / NeoForge 0.3.3
tags:
  - cobblemon
  - spawner
---

## 스포너를 설치하고 소환 방식을 고르기

1. 크리에이티브 탭에서 **DCE Spawner**(`cobble_npc_core:npc_spawner`)를 꺼내 배치합니다. 편집 권한이 있는 상태에서 **DCE Core**를 들고 블록을 우클릭합니다.
2. **Spawn Target**에서 소환할 대상을 고르고 **Spawn Method**에서 등장 방식을 확인합니다. 선택에 따라 첫 번째 설정 탭이 바뀝니다.
3. 소환 방식·발동 조건을 바꾼 뒤 **Spawner enabled**와 **Save Spawner**를 확인합니다. **NPC Sources**의 추가·제거와 **Save Weight**는 각 버튼을 누르면 서버에 바로 반영됩니다.

| 만들려는 것 | Spawn Target | Spawn Method | 설정 탭 |
| --- | --- | --- | --- |
| 저장한 상인·트레이너·기타 NPC를 배치 | NPC | Regular Spawn | NPC Sources |
| 설정한 종의 야생 포켓몬을 월드에 등장 | Pokémon | Regular Spawn | Pokémon Sources |
| 풀을 밟을 때 야생 포켓몬 배틀 시작 | Pokémon | Grass Encounter | Wild Pokémon Setup |

![0.3.3 스포너에서 NPC, 포켓몬 일반 소환, 풀숲 조우를 전환합니다.](assets/media/guides/dce-033/spawner-modes.mp4 "DCE 0.3.3 / NeoForge 1.21.1 영문 UI. 포켓몬 소스에 꼬링크를 입력하고 풀숲 조우 화면의 범위와 확률을 확인합니다.")

## 트레이너 한 명을 소환하기

1. DNPC 한 명을 만들고 DCE **Trainer Editor**에서 **Trainer Battle**을 켭니다. **vs Trainer** 파티와 시작 방식 **Interaction**을 설정해 NPC에 **Apply**합니다. 필요하면 배틀 프레젠테이션도 연결합니다. 원본 NPC에게 빈손으로 말을 걸어 설정을 먼저 확인합니다. [첫 트레이너 설정](#drm-cobblemon-editor/cobblemon-editor-setup)
2. 같은 NPC를 DNPC 편집기에서 다시 열어 **Save to NPC → Save As**로 `route_trainer` 템플릿을 저장합니다. 외형이나 파티를 바꿀 때도 원본에 적용한 다음 템플릿을 저장합니다. [DNPC 템플릿 저장](#dochi-npc-core/npc-core-templates)
3. 스포너에서 **NPC → Regular Spawn → Spawn**을 엽니다. 길목에서 처음 시험할 때는 **While target is nearby**, **Target radius** 8, **Max active** 1, **Cooldown (ticks)** 200을 사용합니다. **Offset X/Y/Z**로 평평한 발밑 위치를 잡고 **Random radius**는 0으로 둔 뒤 **Save Spawner**로 저장합니다.
4. **NPC Sources → Add NPC Source**에서 이름을 검색하고 **DNPC Template** 항목을 추가합니다. 기존 DCE **Saved NPC** 또는 **Filled Soul Stone**도 목록에서 선택할 수 있습니다. 소스를 추가하면 스포너가 켜집니다.
5. 생존 모드에서 배틀 가능한 파티를 준비하고 범위에 들어갑니다. 트레이너가 나타나면 빈손으로 말을 걸어 배틀을 시작합니다. 소환 발동과 배틀 시작 방식은 별개로 설정합니다.

![트레이너 템플릿을 등록하고 실제로 소환한 뒤 스포너에서 관리합니다.](assets/media/guides/dce-033/spawner-trainer-workflow.mp4 "DCE 0.3.3 / NeoForge 1.21.1 인게임 영상. 템플릿 등록, 생존 모드에서 소환, 가중치 저장, Remove when inactive를 켠 뒤 스포너를 비활성화해 트레이너를 회수하는 과정입니다.")

![DNPC Template 목록에서 route_trainer를 선택한 화면.](assets/media/guides/dce-033/spawner-trainer-template.png "DCE 0.3.3 / NeoForge 1.21.1 영문 UI. 저장한 트레이너 템플릿을 찾아 스포너에 추가합니다.")

![스포너에서 소환되어 길목에 나타난 Trail Trainer.](assets/media/guides/dce-033/spawner-trainer-world.png "DCE 0.3.3 / NeoForge 1.21.1. 생존 모드 플레이어가 범위 안으로 들어가자 트레이너가 나타납니다.")

## 트레이너 소환 조건과 개체 관리

| **Spawn**의 발동 방식 | 소환 시점 |
| --- | --- |
| **Continuous** | 빈자리가 생기면 대기 시간마다 한 명씩 보충합니다. **Require target**을 켜면 조건에 맞는 플레이어가 범위에 있어야 합니다. |
| **While target is nearby** | 조건에 맞는 플레이어가 범위 안에 있는 동안만 한 명씩 보충합니다. |
| **When target enters** | 범위 안의 적격 플레이어 수가 0명에서 1명 이상으로 바뀔 때 **Wave size**만큼 시도합니다. 다른 적격 플레이어가 남아 있으면 다시 진입해도 새 발동이 생기지 않습니다. |
| **On redstone pulse** | 레드스톤 신호가 꺼짐에서 켜짐으로 바뀔 때마다 **Wave size**만큼 시도합니다. 레버를 켜 둔 상태에서는 한 번만 발동합니다. |

- **Conditions → Use conditions**에서 대상 플레이어의 조건을 지정합니다. 대상 판정은 크리에이티브와 관전 플레이어를 제외합니다. **Max active**는 어떤 방식에서도 동시에 남아 있을 수 있는 개체의 상한입니다.
- 여러 트레이너를 섞으려면 **NPC Sources**에서 각 행의 **Weight**를 입력하고 **Save Weight**를 누릅니다. 두 소스의 가중치가 300과 100이면 선택 비율은 3:1입니다. 이미 나온 트레이너는 가중치 변경으로 교체되지 않습니다. 배정을 하나만 빼려면 **Remove NPC**를 사용합니다. 소스가 두 개 이상일 때 **Remove All**이 표시됩니다.
- **Active spawns**와 **Last state**로 현재 개체 수와 최근 상태를 확인합니다. 새 소환만 멈추려면 **Spawner enabled**를 끄고 저장합니다. 기존 개체도 회수하려면 **Remove when inactive**를 함께 켜거나, 소스 목록까지 비울 때 **Remove All**을 사용합니다. 펄스 방식은 **Remove when inactive**를 지원하지 않습니다. 배틀 중인 개체가 잠겨 있으면 배틀이 끝난 뒤 다시 적용합니다.

![소환된 트레이너를 확인하고 소스 가중치를 저장한 화면.](assets/media/guides/dce-033/spawner-trainer-management.png "DCE 0.3.3 / NeoForge 1.21.1 영문 UI. Active spawns가 1인 상태에서 Weight를 300으로 저장합니다.")

## 배틀을 자동으로 열지 않는 포켓몬 소환

**Pokémon → Regular Spawn → Pokémon Sources**에서 종, 최소·최대 레벨, 가중치를 입력합니다. 종 검색기를 쓰거나 `cobblemon:shinx`처럼 설치된 종 ID를 입력합니다. 레벨은 1–100, 가중치는 1–1000이며 입력하지 않은 행은 비워 둡니다. 예를 들어 꼬링크와 구구의 가중치를 3과 1로 두면 두 행의 선택 비율은 3:1입니다.

**Spawn**에서 아래 설정을 확인합니다. 첫 시험은 플레이어 근처의 평평한 지면에서 **Wave size**와 **Max active**를 각각 1로 두면 결과를 확인하기 쉽습니다. 저장 후 발동 지점에 접근해 지정 종과 레벨 범위의 포켓몬이 월드에 나타나는지 봅니다.

| 설정 | 동작 |
| --- | --- |
| Mode | 지속 동작, 대상이 가까이 있을 때, 대상이 진입할 때, 레드스톤 펄스 중 선택 |
| Cooldown / Max active / Wave size | 소환 간격(틱), 동시에 유지할 개체 상한, 한 번 발동할 때의 소환 수 |
| Target radius | 발동 대상을 찾는 스포너 주변 거리 |
| Offset X/Y/Z / Random radius | 스포너 기준 등장 위치와 그 위치 주변의 무작위 범위 |
| Conditions / Effects | 발동 대상의 조건, 블록 표시 여부와 소환 효과 |

## 풀숲을 지나면 야생 배틀 열기

1. **Pokémon → Grass Encounter → Wild Pokémon Setup**을 고릅니다. **First corner**, **Second corner**에 월드 X/Y/Z를 입력하거나 **Select area in world**를 사용합니다. 두 모서리 블록을 포함하며, 각 축에서 두 모서리 모두 스포너 기준 32블록 안에 둡니다. 플레이어가 서 있을 짧은 풀이나 키 큰 풀의 높이까지 범위에 넣습니다.
2. 조우 표에 종·레벨·가중치를 입력합니다. **Encounter chance per step (%)**는 1–100입니다. 시험에서는 100으로 올려 범위부터 확인한 뒤 운영할 확률로 낮춥니다. 한 걸음의 발동 확률과 발동한 뒤 종을 고르는 가중치는 각각 적용됩니다.
3. **Timing**에서 재사용 대기 시간과 동시 야생 개체 한도를 확인합니다. **Battle presentation**과 **Pre-battle scene**은 필요할 때 지정합니다. 장면과 프레젠테이션을 둘 다 연결하면 장면 → 프레젠테이션 → 배틀 순서로 진행합니다.
4. **Save Spawner**로 저장합니다. 생존 모드에서 전투 가능한 포켓몬을 파티에 넣고, 풀밭의 서로 다른 블록 사이를 걸어 보세요. 배틀이 열리면 상대 이름·레벨·HP가 표시됩니다.

![준비된 풀밭을 걸어 야생 꼬링크와 전투를 시작합니다.](assets/media/guides/four-mods-20261129/dce-wild-encounter.mp4 "풀숲에서 배틀이 시작되는 장면입니다. DCE 0.3.2, Fabric 1.21.1 영문 UI로 촬영했습니다.")

![배틀 중 공격을 맞은 야생 꼬링크의 체력 표시입니다.](assets/media/guides/four-mods-20261129/dce-wild-hud.png "DCE 0.3.2 / Fabric 1.21.1. 화면 오른쪽 위 상대 정보에서 이름·레벨·남은 HP를 확인합니다.")

월드 선택기를 쓰면 우클릭 두 번으로 모서리 A와 B를 정한 뒤 **Apply**나 Enter를 눌러 편집기로 돌아갑니다. 선택한 두 점의 여섯 좌표가 입력란에 채워집니다.

## 저장된 숨은 트레이너와 이전 월드

0.3.2에서 저장한 숨은 트레이너 스포너는 0.3.3에서도 **Hidden Trainer (Legacy)**로 열립니다. **Trainer Encounter Setup**은 같은 차원에 있는 배우와 프로필을 가진 활성 **Command** [Battle Scheduler](#drm-cobblemon-editor/cobblemon-battle-scheduler) 파일을 사용합니다. 저장된 레거시 모드를 계속 쓸 블록이라면 그 모드를 유지하고 설정을 편집하세요. 새 트레이너를 배치할 때는 **NPC → Regular Spawn**에서 템플릿을 소환한 뒤 트레이너의 조우 조건으로 배틀을 엽니다.

**Effects**에서 숨긴 스포너는 편집 권한이 있는 사람이 코어를 들면 청록색 윤곽으로 찾을 수 있습니다. 기존 DRM 블록은 [DRM 스포너와 클론](#drm-cobblemon-editor/cobblemon-clone-library-spawner)에서 다룹니다. DCE 스포너의 조우·포켓몬 소스 설정은 월드의 `data/dce_spawner_encounters/<namespace>/<dimension>/<x>_<y>_<z>.json`에 저장됩니다. 서버 파일을 직접 수정했다면 해당 스포너가 있는 청크를 다시 불러옵니다.

## 소환이나 배틀이 시작되지 않을 때

| 증상 | 확인할 곳 |
| --- | --- |
| DNPC 템플릿이 목록에 없음 | DNPC가 설치됐는지, 해당 서버에서 템플릿을 저장했는지 확인하고 스포너를 다시 엽니다. |
| 설정을 바꿨는데 계속 이전 방식으로 작동 | **Save Spawner**를 누르고 저장 결과와 **Spawner enabled**를 확인합니다. |
| 풀숲을 지나도 배틀이 열리지 않음 | 생존 모드, 전투 가능한 파티, 풀 높이의 Y 범위, 재사용 대기 시간, 걸음당 확률을 확인합니다. |
| 일반 소환이 멈춤 | 레드스톤과 대상 조건, **Max active**, 소환 지점에 개체가 들어갈 공간을 확인합니다. |
| 트레이너는 나타났지만 배틀이 열리지 않음 | 원본 NPC에 **Trainer Battle**과 **Interaction**을 적용한 후 템플릿을 저장했는지 확인합니다. 전투 가능한 파티를 넣고 소환된 NPC에게 빈손으로 말을 겁니다. |

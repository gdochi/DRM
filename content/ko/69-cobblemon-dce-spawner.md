---
title: DCE 스포너로 NPC·포켓몬 소환과 풀숲 조우 만들기
slug: cobblemon-dce-spawner
order: 568
description: DCE 0.3.3 스포너에서 DNPC 템플릿과 야생 포켓몬을 소환하고 풀숲 배틀을 설정합니다.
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
3. 소스와 발동 조건을 채운 뒤 **Spawner enabled**를 켜고 **Save Spawner**를 누릅니다. 저장하기 전까지 월드에서는 이전 설정으로 작동합니다.

| 만들려는 것 | Spawn Target | Spawn Method | 설정 탭 |
| --- | --- | --- | --- |
| 저장한 상인·트레이너·기타 NPC를 배치 | NPC | Regular Spawn | NPC Sources |
| 설정한 종의 야생 포켓몬을 월드에 등장 | Pokémon | Regular Spawn | Pokémon Sources |
| 풀을 밟을 때 야생 포켓몬 배틀 시작 | Pokémon | Grass Encounter | Wild Pokémon Setup |

![0.3.3 스포너에서 NPC, 포켓몬 일반 소환, 풀숲 조우를 전환합니다.](assets/media/guides/dce-033/spawner-modes.mp4 "DCE 0.3.3 / NeoForge 1.21.1 영문 UI. 포켓몬 소스에 꼬링크를 입력하고 풀숲 조우 화면의 범위와 확률을 확인합니다.")

## DNPC 템플릿으로 NPC 소환하기

1. DNPC에서 사용할 NPC를 템플릿으로 저장합니다. 트레이너라면 템플릿을 저장하기 전에 파티·배틀 방식·프레젠테이션을 연결합니다.
2. 스포너에서 **NPC → Regular Spawn → NPC Sources**를 엽니다. **Add NPC Source**에서 템플릿 이름을 검색하고 **DNPC Template**으로 표시된 항목을 선택합니다. 기존 DCE 저장 NPC나 소울 스톤을 사용할 경우에도 같은 목록에서 고릅니다.
3. 여러 소스를 등록했다면 배정된 NPC를 선택해 가중치를 조정합니다. 가중치가 클수록 한 번 소환할 때 그 소스가 선택될 비율이 높습니다.
4. **Spawn**에서 발동 방식과 등장 위치를 정한 뒤 저장합니다. 범위 밖에 나갔다 다시 들어오는 방식으로 시험하려면 **When target enters**를 고릅니다. 트레이너가 실제로 소환되면 연결된 배틀 설정과 프레젠테이션을 사용합니다.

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

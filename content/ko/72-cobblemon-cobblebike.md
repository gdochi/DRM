---
title: 코블바이크 탑승·설치·주행 성능 편집
slug: cobblemon-cobblebike
order: 569
description: 코블바이크로 주행하고, 월드에 공용 자전거를 설치하고, 성능과 파티 보너스를 설정합니다.
product: drm-cobblemon-editor
section: cobblebike
category: Cobblebike
status: Guide
version: Fabric / NeoForge 0.3.3
tags:
  - cobblemon
  - cobblebike
---

## 플레이어가 바로 타기

크리에이티브의 **Dochi's Cobblemon Editor** 탭에서 코블바이크 키트를 꺼냅니다. 평평하고 마른 공간에서 키트를 우클릭하거나 **Mount Cobblebike** 기본 키인 **V**를 누릅니다. V는 손에 든 키트, 4블록 이내에서 시야에 들어오는 탑승 가능한 자전거, 인벤토리의 키트 순으로 확인합니다. 공용 자전거는 웅크리지 않은 상태로 우클릭해도 탈 수 있습니다. 키가 겹치면 Minecraft 조작 설정에서 **Mount Cobblebike**를 변경합니다.

| 기본 키 | 동작 |
| --- | --- |
| W / S | 전진 / 전진 중 제동, 정지 후 후진 |
| A / D | 좌우 조향 |
| Space | 지상에서 홉. 프리셋에 홉 높이가 설정되어 있어야 합니다. |
| 왼쪽 Shift | 하차 |

가속 키를 놓으면 관성으로 조금 더 굴러갑니다. 주행음은 속도에 따라 달라집니다. 서바이벌에서 개인 자전거를 꺼내면 키트 한 개가 자전거로 배치됩니다. 하차한 뒤 소유자가 웅크린 채 자전거를 우클릭하면 키트로 회수합니다. 자동 회수 시 인벤토리가 가득 찼다면 빈 슬롯을 만든 뒤 돌려받습니다.

![파이리 코블바이크 키트에 탑승해 1인칭과 3인칭으로 주행합니다.](assets/media/guides/dce-033/cobblebike-first-ride.mp4 "DCE 0.3.3 / Minecraft 1.21.1 영문 UI. 키트를 든 상태에서 탑승하고 시점을 바꿉니다.")

## 마을이나 코스에 공용 자전거 설치하기

1. 크리에이티브에서 **Cobblebike Installer**(`dochi_cobblemon_editor:cobblebike_installer`)를 꺼내 주변이 비어 있고 바닥이 마른 곳에 배치합니다. 청록색 홀로그램이 보이면 빈손으로 설치기를 우클릭합니다.
2. **Place a Cobblebike → Choose a bike**에서 모델을 고릅니다. 월드 미리보기로 차체가 놓일 위치와 방향을 확인한 뒤 **Place**를 누릅니다. 방향은 0° 북, 90° 동, 180° 남, 270° 서입니다.
3. 배치된 자전거에 **DCE Core**를 사용해 **Cobblebike Settings**를 엽니다. **Allow players to ride**, **Allow DNPCs to ride**와 방향을 정한 뒤 **Apply**합니다. 주행 중에는 하차 후 방향을 수정합니다.
4. Axiom으로 설치기를 복사하거나 크리에이티브에서 휠 클릭하면 모델·방향·탑승 권한도 함께 복사됩니다. 복사본을 배치한 뒤 각 위치에서 방향과 탑승 허용 상태를 확인합니다.

![홀로그램으로 위치를 확인하고 설치기로 코블바이크를 월드에 배치합니다.](assets/media/guides/dce-033/cobblebike-installer.mp4 "DCE 0.3.3 / Minecraft 1.21.1 영문 UI. 설치기에서 고른 자전거가 월드에 나타납니다.")

플레이어와 DNPC의 탑승 권한은 설치 직후 둘 다 꺼져 있습니다. 공유할 자전거에서는 해당 스위치를 켠 뒤 적용하세요.

## 모델과 기본 티어

| 티어 | 코블바이크 |
| --- | --- |
| 입문형 / Default | 노멀 |
| Tier 1 / Touring | 도치, 트레일, 꼬부기, 이상해씨, 메타몽, 푸린 |
| Tier 2 / Sport | 일렉트릭, 파이리, 팬텀, 잠만보, 팽도리 |
| Tier 3 / Aero, Pursuit, Lunar | 레쿠쟈, 뮤츠, 루나아라 |

높은 최고속도를 원하면 레쿠쟈, 빠른 가속과 제동을 원하면 뮤츠, 큰 단차와 높은 홉을 원하면 루나아라의 기본 프리셋을 비교합니다. 인벤토리의 키트 툴팁에서 서버에 저장된 기본 성능 수치를 볼 수 있습니다.

## 제작자가 주행 프리셋 설정하기

1. `/dce`에서 **Cobblebike Editor**를 엽니다. DRM을 함께 설치했다면 DRM 편집기 선택기에서도 열 수 있습니다.
2. **Cobblebike style**에서 외형을 고릅니다. **New preset**은 기본 성능으로 새 프리셋을 만들어 배정합니다. **Duplicate and assign**은 현재 성능과 파티 보너스 규칙을 복제해 배정합니다. 노멀은 **Frame palette**에서 6가지 색을 고를 수 있습니다.
3. **Performance**에서 최고속도, 후진 속도, 가속도, 제동력, 관성 감속을 설정합니다. 기본 단차와 **Run-up speed**에 도달했을 때 오를 수 있는 **Run-up step height**를 따로 지정합니다. **Hop height**는 점프 키로 뛰는 높이입니다. 빠른 코스는 **Create speed preset**, 짧은 홉이 필요한 코스는 **Create trick preset**에서 시작해 조정할 수 있습니다.
4. **Save**를 누른 뒤 저장 완료 메시지를 확인합니다. 같은 프리셋을 공유하는 외형에는 저장한 값이 함께 적용됩니다. 외형 한 가지의 값만 바꾸려면 복제본을 배정합니다. 서버는 프리셋과 외형별 배정을 `config/dochi_rpg_maker/cobble_npc/cobblebike/performance.json`에 저장합니다.

![코블바이크 에디터의 기본 성능과 여섯 가지 노멀 프레임 색입니다.](assets/media/guides/dce-033/cobblebike-editor.png "DCE 0.3.3 / NeoForge 1.21.1 영문 UI. 노멀 자전거의 Default 프리셋에서 최고속도는 6.4블록/초, 기본 단차는 0.6블록입니다.")

## 파티에 따라 주행 보너스 주기

**Abilities → Add ability**에서 조건을 정하고 활성화합니다. 파티 타입, 종, 특성, 최소 인원, 기절하지 않은 포켓몬만 셀지 지정할 수 있습니다. 예를 들어 일렉트릭 코블바이크에 전기 타입 1마리가 있을 때만 **Top speed increase** 10%를 적용합니다. 다른 규칙에는 가속이나 단차 보너스를 붙일 수 있습니다.

**Restore party HP**는 대상 범위(파티 전체, 조건에 맞는 포켓몬, 선두), 최대 HP의 회복 비율, 회복 간격을 사용합니다. **Only while moving**을 켜면 주행 중에만 회복합니다. 저장한 뒤 조건에 맞는 파티와 맞지 않는 파티를 번갈아 태워 차이를 확인합니다.

## DNPC를 자전거에 태우기

DNPC 주행에는 **Dochi NPC**와 NPC Actor API를 제공하는 **DRM**이 필요합니다. 운영자 권한 레벨 2로 아래 명령을 실행할 수 있습니다. 예시는 `bike_driver` 태그를 붙인 DNPC와 `route_bike` 태그를 붙인 월드 자전거를 사용합니다. 대상 태그와 좌표를 월드에 맞게 바꾸세요.

```text
/cobblebike npc world @e[tag=bike_driver,limit=1] @e[tag=route_bike,limit=1] 120 64 80
/cobblebike npc via @e[tag=bike_driver,limit=1] 135 64 80
/cobblebike npc stop @e[tag=bike_driver,limit=1]
```

월드 자전거에는 **Allow DNPCs to ride**를 켜고, 자전거의 32블록 이내에 다른 작업을 수행 중이지 않은 DNPC를 둡니다. 첫 명령 끝에 좌표를 이어 붙이거나 주행 중 두 번째 명령으로 경유점을 추가합니다. 경유점은 최대 16개까지 로드된 청크에 두고, 출발점과 첫 경유점 및 각 구간을 128블록 이내로 잡습니다. 지상에 이어진 경로에서 먼저 시험합니다. 세 번째 명령으로 주행을 중단합니다.

## 탑승이나 설정이 반영되지 않을 때

| 증상 | 확인할 곳 |
| --- | --- |
| 키트를 써도 탑승하지 않음 | 머리 위와 옆 공간이 비었는지, 바닥이 마른지 확인합니다. V가 다른 동작과 겹치는지도 확인합니다. |
| 설치한 자전거가 탑승을 거부함 | **Cobblebike Settings**의 플레이어·DNPC 탑승 권한과 현재 탑승자를 확인합니다. |
| 홉이나 높은 단차 오르기가 안 됨 | 현재 외형에 배정된 프리셋의 **Hop height**, 도움닫기 속도와 단차 높이를 확인합니다. |
| 파티 보너스가 들어오지 않음 | 서버에 저장했는지, 규칙이 활성화됐는지, 파티와 주행 조건이 일치하는지 확인합니다. |

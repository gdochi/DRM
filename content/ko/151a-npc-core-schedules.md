---
title: 하루 시간표와 탈것 탑승
slug: npc-core-schedules
order: 1512
description: 일할 시간·쉬는 시간·탑승할 탈것을 설정합니다.
product: dochi-npc-core
category: 시간표
section: editor
status: 사용 안내
version: 0.1.8
audience: NPC 제작자
---

[양봉·낚시와 청크 밖 일정](#dochi-npc-core/npc-core-nature-travel) · [이름·포즈 설정](#dochi-npc-core/npc-core-names-poses)

## 낮에는 일하고 밤에는 쉬게 하기

1. NPC 편집기 왼쪽의 **Schedule**을 엽니다.
2. 가운데 **Add time**을 누릅니다. 오른쪽 **Time slot name**에 ‘낮 근무’처럼 이름을 쓰고 바로 옆 **✓**로 이름을 반영합니다.
3. 오른쪽 **Start (world ticks) / End (world ticks)**에 시작·종료 시각을 입력합니다.
4. 가운데 시간대 행의 **+**로 할 일을 추가하고 그 액션을 골라 장소·대상을 정합니다.
5. 밤 시간대를 하나 더 만들고 **Rest** 또는 **Sleep in assigned bed**와 쉴 곳이나 침대를 지정합니다.
6. 가운데 위 **Enable schedule**을 켠 뒤, 상단 **Save to NPC**로 NPC에 저장합니다.

![DNPC의 Schedule에서 Add time을 누른 직후. 가운데 0–1000 시간대, 오른쪽에 이름과 시작·종료 시각이 있습니다.](assets/media/guides/dnpc-012-neo1211/dnpc-schedule-add.png "DNPC 0.1.2 / NeoForge 1.21.1. 시간대 행의 +가 할 일 추가입니다. 이름 옆 ✓는 이름 반영이며 NPC 전체 저장은 상단 Save to NPC로 합니다.")

화면의 `0–1000`은 막 추가한 기본 시간대입니다. 낮 내내 일하게 하려면 종료 시각도 원하는 시간으로 바꿉니다. 시간대만 만들고 할 일을 넣지 않았거나 **Enable schedule**이 꺼져 있으면 작업 예제가 완성된 상태가 아닙니다.

| 하루 시각 | 입력할 틱 |
| --- | --- |
| 오전 6시 | 0 |
| 낮 12시 | 6000 |
| 저녁 6시 | 12000 |
| 밤 12시 | 18000 |

액션 추가 목록에서는 ‘벌목’, ‘운반’, ‘탑승’처럼 검색할 수 있습니다. 분류와 검색을 함께 사용합니다.

![시간대 행의 +를 눌러 연 액션 선택기. 왼쪽 작업 분류, 오른쪽 구체적인 행동과 위쪽 검색창이 보입니다.](assets/media/guides/dnpc-012-neo1211/dnpc-action-picker.png "Movement and waiting에는 이동·대기·탑승·순찰이 있습니다. 분류를 고른 뒤 오른쪽의 실제 행동을 선택합니다.")

## 침대 지정하기

![Houses에서 Assign bed를 누르고 침대를 지정·저장한 뒤 NPC가 침대로 걸어가 잠드는 과정.](assets/media/guides/short-videos-color-20261106/dnpc-bed-assignment.mp4 "DNPC 0.1.3 / NeoForge 1.21.1, 영문 UI의 실제 촬영입니다. 밤 시간표는 촬영용 월드에 미리 구성했으며, 침대 연결과 실제 수면을 확인했습니다.")

**Houses → Assign bed**를 누른 뒤 월드에서 사용할 침대를 **Shift+우클릭**합니다. 편집기로 돌아오면 **Bed assigned**를 확인하고 **Save to NPC**로 저장합니다. 시간표의 밤 시간대에는 **Sleep in assigned bed**를 넣고 **Enable schedule**을 켭니다. 집 위치만 정하는 것과 침대를 연결하는 것은 별도 단계입니다.

## 예시 시간표 불러오기

**스케줄 불러오기**에서 원하는 예시를 고른 뒤 장소·대상만 내 월드에 맞게 바꿉니다. ‘일반/군용’과 ‘필요 애드온’ 필터로 찾습니다.

![Load schedule로 연 Schedule library. 작업 예시와 필요한 애드온, 카테고리 필터와 Select 버튼이 보입니다.](assets/media/guides/dnpc-012-neo1211/dnpc-schedule-load.png "설명을 읽고 예시를 고른 뒤 Select로 불러옵니다. 필요한 애드온이 없는 조리 예시는 사용할 수 없다는 안내가 표시됩니다.")

예를 들어 **Wheat delivery task**는 밀만 모아 옮기는 시작 예시입니다. 납품할 보관함을 지정해야 움직입니다. **Cooking task**는 조리 모드가 필요하며 재료 출처·작업 장치·완성품 보관함·조리법을 지정해야 합니다. [조리 작업](#dochi-npc-core/npc-core-cooking)으로 이어집니다.

1.20.1·1.21.1에서는 DW 경비·순찰·호위 예시와 DWE 승무원 예시도 있습니다. DW는 Forge·NeoForge용이며, 차량 예시에는 DW·DWE·SuperbWarfare가 필요합니다. 사용할 수 없는 예시는 필요한 모드를 표시합니다. DW 군용 일정은 시간대마다 액션 하나를 사용합니다.

기존 NPC의 **이전 AI 호환 모드**는 예전 행동을 유지하는 선택입니다. 일반 시간표로 바꿀 때는 **스케줄 타입**과 활성화 스위치를 함께 확인합니다.

## 보트·말·차량에 태우기

1. 시간대의 액션을 **이동 → 탈것 탑승**으로 정합니다.
2. 주변 빈 탈것을 자동으로 찾게 하거나 🔍로 특정 탈것을 고릅니다.
3. 탐색 중심과 반경을 정합니다. 기본 반경은 16블록, 범위는 1~32블록입니다.
4. 좌석을 고릅니다. 일반 보트·수레·말은 **-1** 자동 선택으로 시작합니다.
5. **일정 종료 시 하차** 여부를 정하고 저장합니다.

NPC는 탈것까지 걸어가서 탑니다. 기본 시도 시간은 600틱이며 20~2400틱으로 바꿀 수 있습니다. 탈것이 멀거나 다른 차원에 있으면 탑승하지 않습니다.

기존 버전의 SuperbWarfare 차량은 실제 좌석 번호 0~63을 고를 수 있습니다. 26.3의 일반 탈것 선택은 바닐라 탈것을 대상으로 하며 앞 승객 자리를 건너뛰지 않습니다. DW/DWE의 26.3 차량 기능은 제공하지 않습니다. 지원되는 Create 환경의 **Create seat**는 이 일반 탈것 목록과 별도로 블록을 지정합니다.

하차할 때는 탈것이 멈추고 안전한 자리가 생길 때까지 기다립니다. 운전 경로·순찰·무장은 DWE나 해당 탈것의 설정에서 정합니다.

## 선박을 지정해 승객 태우기

DNPC 0.1.8에서 Small Ships 연동은 Forge 1.20.1과 Fabric·NeoForge 1.21.1에서만 사용합니다. 호환되는 Small Ships를 설치한 뒤 NPC를 부두로 옮기세요. 시간표의 선박 이름 칸이나 돋보기를 누르면 NPC 주변 32블록 안의 배를 검색합니다.

![이름이 같으면 UUID와 왼쪽 아래 거리를 비교하세요. 적용 후 시간표까지 저장해야 합니다.](assets/media/guides/dec-20261213/ship-0.png "DNPC 0.1.8 / Small Ships 2.0.2 / Forge 1.20.1 · EN. 이름이 같으면 UUID와 왼쪽 아래 거리를 비교하세요. 적용 후 시간표까지 저장해야 합니다.")

![시간대가 시작되면 NPC가 빈 일반석에 탑니다. 일정이 끝나도 내리지 않으면 배를 세우고 안전한 부두 공간을 확보하세요.](assets/media/guides/dec-20261213/ship.mp4 "DNPC 0.1.8 / Small Ships 2.0.2 / Forge 1.20.1 · EN. 시간대가 시작되면 NPC가 빈 일반석에 탑니다. 일정이 끝나도 내리지 않으면 배를 세우고 안전한 부두 공간을 확보하세요.")

## Create 작업 시간표

시간대의 **+ → Create**에서 크랭크·밸브·연마·주소 배송·주문 창구·공장 가공·자재 주문·조건 제어·점검을 고릅니다. [Create 연계 시작과 영상](#dochi-npc-core/npc-core-create-start)에서 월드 블록 선택과 저장부터 따라 하세요. Create 좌석은 **Mount vehicle → Create seat**, 주문 창구는 별도의 **Stock Ticker Attendance**입니다.

## 영업 시간이 있는 상점

DRM 상점을 일정에 연결하면 정해진 시간에만 거래할 수 있습니다. 영업이 끝났다면 전에 열어 둔 상점 화면에서도 거래가 되지 않습니다.

**DRM functions → Use DNPC function schedule**도 확인합니다. 꺼져 있으면 직접 적용한 DRM 파일을 사용하고, 켜면 시간표의 연결이 직접 연결보다 우선합니다. 시간표의 파일 경로가 비어 있으면 해당 기능이 꺼지므로, 스위치를 켜는 것만으로 영업 시간을 만든 상태가 아닙니다.

![DRM functions 화면의 DRM Apply 버튼과 Use DNPC function schedule 스위치.](assets/media/guides/dnpc-012-neo1211/dnpc-drm.png "DRM Apply는 기능 파일을 붙이는 창을 엽니다. 아래 스위치는 시간표의 연결을 우선할지 정합니다.")

---
title: 양봉·낚시와 청크 밖 일정
slug: npc-core-nature-travel
order: 1513
description: 양봉과 낚시 작업을 준비하고, 청크 밖 일정과 실험적 Create 열차의 조건을 확인합니다.
product: dochi-npc-core
section: editor
category: NPC Core
status: Guide
version: 0.1.6
tags:
  - dnpc
  - schedule
---

## 양봉업자와 낚시꾼

1. **Schedule**에서 시간대에 작업을 추가하고 **Beekeeper** 또는 **Fisher**를 고릅니다. **Work area**를 벌통이나 육지에서 접근할 수 있는 물가를 포함하도록 잡습니다.
2. 양봉은 꿀 단계가 가득 찬 바닐라 벌통·벌집에서 진행됩니다. 벌집 조각은 주 손에 가위를, 꿀병은 NPC 보관함에 빈 유리병을 넣습니다. 기본값에서는 벌통 밑 모닥불 연기가 필요합니다. 보관 공간이 없으면 수확을 기다립니다.
3. 낚시에는 주 손 낚싯대와 시야가 트인 수면이 필요합니다. 최소·최대 대기 시간을 편집합니다. 정상적으로 던지면 물 위에 줄과 찌가 보입니다. 얕거나 막힌 곳에서는 바닐라 보물 조건을 충족하지 못할 수 있습니다.
4. NPC 보관 공간을 확보하고 필요하면 상자 납품을 설정합니다. **Save to NPC**로 저장한 뒤 현재 시간대에 실제 수확, 회수 또는 납품을 확인합니다. 양봉과 낚시는 로드된 NPC와 작업 구역에서 진행됩니다.

![양봉 작업의 수확물 목록에 벌집 조각과 꿀병이 보입니다.](assets/media/guides/four-mods-20261129/dnpc-beekeeper.png "DNPC 0.1.4 / NeoForge 1.21.1 영문 UI. Job settings에서 수확물을 고르고 위쪽 Target과 Area radius로 작업 구역을 지정합니다.")

![낚시 작업을 저장한 뒤 확인한 일정과 최소 대기 시간입니다.](assets/media/guides/four-mods-20261129/dnpc-fisher.png "DNPC 0.1.4 / NeoForge 1.21.1 영문 UI. 낚시의 대기 시간은 틱 단위로 입력합니다.")

## 청크 밖에서 진행할 일정

- NPC별 **Run day cycle while chunks are unloaded**는 기본값이 꺼져 있습니다. 켜면 확인된 경로의 이동과 시간대 전환을 계속할 수 있습니다. 실제 블록이나 인벤토리를 바꾸는 작업은 대상 구역과 연동 모드의 조건을 따릅니다.
- **World NPC Management**에서 내려간 NPC의 마지막 위치와 진행 상태를 확인하고 필요하면 일시 정지합니다. 목적지가 막혔거나 경로 기록이 없다면 월드가 로드된 동안 실제 경로부터 시험합니다.
- Create 열차는 실험적입니다. 일정에서 열차 이동을 고르고 **Train and stations**, **Boarding route**, **Alighting route**에서 실제 열차·승하차 역·객차 안팎의 연결 경로를 구성합니다. 승차와 하차를 각각 확인한 후 청크 밖 진행을 시험합니다.
- Create 택배·Stock Ticker의 청크 밖 주문은 Forge 1.20.1, NeoForge 1.21.1, Fabric·NeoForge 26.3 범위입니다. [Create 작업 준비](#dochi-npc-core/npc-core-create-start)에서 설치 환경과 실제 작업 연결을 확인하세요.

---
title: NPC 양손 사격 설정
slug: warfare-dual-wield
order: 366
description: TaCZ 권총 두 자루를 장착하고 사격과 손별 재장전을 확인합니다.
product: dochi-warfare
category: 총기 연동
section: integrations
status: Published
version: 0.3.4
---

DW 0.3.4의 **Double-Handed**는 NPC가 지원되는 TaCZ 권총을 양손으로 운용하는 기능입니다. Forge 1.20.1, NeoForge 1.21.1, Fabric 1.21.1에서 사용할 수 있습니다. DNPC 또는 CustomNPCs NPC를 준비하고 [로더별 설치 안내](#dochi-warfare/warfare-setup)를 확인하세요.

## 1. 오른손과 왼손에 권총 장착하기

1. **DW Npc Core**로 NPC를 열고 **Gun → Double-Handed**를 켭니다. 각 손을 따로 구성하려면 **Shared Set**을 끕니다.
2. **R-Hand → Current**에서 돋보기로 **Search Gun**을 열고 TaCZ 권총을 선택합니다. **L-Hand → Current**에서도 같은 방식으로 고릅니다. **TaCZ Catalog**는 설치된 카탈로그, **Player Inv**는 내 인벤토리입니다. 이름이나 총기 ID로 검색한 뒤 아이콘과 **Select**를 누릅니다.
3. 오른쪽 미리보기에서 양쪽 총을 확인하고 상단 **Save**를 누릅니다.

![Gun 화면의 양손 토글과 NPC 미리보기](assets/media/guides/dw-034-dual-wield/gun-controls.png "Forge 1.20.1 / DW 0.3.4 초기 빌드. Gun에서 Double-Handed가 켜져 있는지 확인합니다.")

![왼손 검색 창에서 인벤토리의 Glock 17을 고르는 과정](assets/media/guides/dw-034-dual-wield/search-gun.mp4 "Forge 1.20.1 / DW 0.3.4 초기 빌드. 영상의 Offhand TaCZ Pistol 선택창은 현재 빌드에서 L-Hand의 Search Gun으로 엽니다.")

![Player Inv에서 Glock 17을 선택해 Select 버튼이 활성화된 화면](assets/media/guides/dw-034-dual-wield/offhand-inventory.png "Player Inv를 선택하고 이름으로 검색한 뒤 총기 아이콘을 누른 상태입니다. Select로 적용합니다.")

## 2. 손별 설정과 양손 프리셋

- **Current** — 선택한 손의 현재 총과 피해 설정을 편집합니다.
- **Assigned** — 지정한 프리셋을 사용합니다. 후보를 고르고 Assign This Preset을 누릅니다.
- **Random at Spawn** — 스폰 때 유효 후보 중 하나를 뽑습니다. 각 행의 퍼센트는 유효 후보의 가중치 합계 기준입니다.
- **Shared Set** — 양손 조합을 한 프리셋에 저장해 함께 적용합니다. 각 손의 피해는 따로 정할 수 있습니다.

![L-Hand의 Random at Spawn에 표시된 세 후보와 확률](assets/media/guides/dw-034-dual-wield/left-hand-random.png "NeoForge 1.21.1 / DW 0.3.4. 왼손 가중치 2·1·1은 50%·25%·25%가 됩니다. 체크박스는 일괄 삭제에 쓰고, 행을 눌러 후보를 편집합니다.")

MS-Mobius Gunspack을 설치하면 **Mobius Scorpion Twins** 계열의 지원 쌍권총을 검색에서 한 번 선택해 양손에 장착할 수 있습니다. 목록에 보이는 이름은 총기 팩 언어에 따라 달라집니다.

![총기 팩의 쌍권총을 선택해 NPC 미리보기에 양손이 표시된 화면](assets/media/guides/dw-034-dual-wield/twins-preview.png "NeoForge 1.21.1 / DW 0.3.3 촬영본. 쌍권총 한 항목을 선택하고 양손 미리보기를 확인합니다.")

## 3. 실제 사격과 왼손 재장전 확인하기

**Senses**에서 **Ranged** 스탠스를, **Targets**에서 테스트할 몹을 고릅니다. **Ammo**에서 **Reload / Supply Ammo**를 켠 뒤 저장하고 사거리와 시야 안에 테스트 대상을 둡니다.

![NPC가 정면을 향해 사격하고 전진한 뒤 왼손을 재장전하고 다시 사격하는 장면](assets/media/guides/dw-034-dual-wield/dual-fire.mp4 "Forge 1.20.1 / DW 0.3.4 / CustomNPCs. 약 3초 지점부터 왼손 재장전과 오른손 사격을 함께 확인할 수 있습니다.")

![NPC가 정면에서 양손 권총을 들어 조준하는 모습](assets/media/guides/dw-034-dual-wield/both-hands-aim.png "조준 중. 정면에서는 NPC의 오른손이 화면 왼쪽, 왼손이 화면 오른쪽에 보입니다.")

![NPC가 오른손 권총을 앞으로 유지하며 왼손 권총을 내린 모습](assets/media/guides/dw-034-dual-wield/left-hand-reload.png "왼손 재장전 중. 오른손은 탄약과 발사 조건이 남아 있으면 계속 사격합니다.")

두 손의 장전 상태와 재장전 타이밍은 따로 진행됩니다. 왼손 **Independent Reload Setup**을 켜면 재장전 정책도 따로 지정할 수 있습니다. 끄면 왼손이 오른손 정책을 사용합니다. **Combined RPM**은 두 손이 공유하는 목표 발사 속도이며, 0이면 선택한 Fire Rate 정책을 따릅니다.

## 한 손만 쏠 때 확인할 것

- **Double-Handed**, 양손의 지원 TaCZ 권총, 상단 **Save**를 확인합니다. PointBlank·SuperbWarfare 총기는 일반 총기 연동에서 사용합니다.
- **Shared Set**을 켰다면 현재 세트에 양손 총이 들어 있는지 확인합니다. **Random at Spawn**에서는 유효한 후보가 있어야 합니다.
- 대상과 시야가 유효하고 예비 탄약이 남아 있는지 확인합니다. 손마다 재장전이 시작되는 시점과 끝나는 시점은 다를 수 있습니다.

[탄약·재장전 설정](#dochi-warfare/warfare-reload-ammo) · [총기별 연동 안내](#dochi-warfare/warfare-gun-integrations)

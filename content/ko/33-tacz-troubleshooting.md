---
title: 문제 해결
slug: warfare-troubleshooting
order: 360
description: 도치 워페어 NPC 총기, 선택형 연동, 차량 AI, 클론, 부비트랩, 탄약, 시각 효과 문제를 확인합니다.
product: dochi-warfare
category: 운영
section: operations
status: Draft
version: 0.3.4
audience: 운영자
tags:
  - troubleshooting
  - reload
  - npc
---

[NPC 양손 사격 안내](#dochi-warfare/warfare-dual-wield)에서 TaCZ 권총 장착, 양손 프리셋, 사격과 한 손 재장전을 영상과 스크린샷으로 따라갈 수 있습니다.

## 빠른 분리 테스트

총기 NPC가 실패하면 여러 값을 한꺼번에 바꾸지 말고 설정을 줄이세요.

1. 새 DNPC 하나를 사용합니다. 1.20.1·1.21.1에서 지원되는 CustomNPCs NPC도 사용할 수 있습니다.
2. 선택형 PointBlank·SuperbWarfare 연동보다 순정 TACZ 1.1.8 총기 하나로 먼저 확인합니다.
3. `TACZ Fire NPC Mode`와 `Enabled`를 켭니다.
4. `Stance: Ranged` 또는 `Stance: Auto`를 사용합니다.
5. `Ammo Stock: -1`로 둡니다.
6. Targets에서 시험할 대상만 지정합니다. 단순히 목록을 비웠다고 모든 대상을 공격하는 것은 아닙니다.
7. `Max Distance` 안에 있고 시야가 열린 타겟 하나로 테스트합니다.

이 상태에서 작동하면 애드온과 총기 루프는 정상입니다. 그 뒤 필터, 유한 탄약, 이동, 풀, FX를 하나씩 추가하세요.

![M4A1을 선택한 실제 DW 총기 화면.](assets/media/guides/warfare-031-neo1211/dw-gun.png "DW 0.3.1 / DNPC 0.1.3 / NeoForge 1.21.1 영문 화면. Stored gun과 NPC Preview 양쪽에 원하는 무기가 있는지 확인합니다. 이 화면은 무기 선택 결과이며 실제 발사 성공을 보여 주는 장면은 아닙니다.")

## 증상별 확인표

| 증상 | 먼저 확인할 것 |
| --- | --- |
| `DW Npc Core`로 원하는 GUI가 열리지 않음 | 크리에이티브 모드에서 DNPC 또는 CustomNPCs NPC는 NPC 설정, 지원 SuperbWarfare 차량은 차량 설정, 허공은 클론 보관함을 엽니다. |
| NPC가 전혀 발사하지 않음 | `TACZ Fire NPC Mode`, `Enabled`, 스탠스, 선택한 지원 총기, 타겟 시야, `Max Distance`, 타겟 규칙, 탄약 재고를 확인합니다. |
| NPC가 타겟을 보지만 기다림 | `Combat Delay Ms`, `Detect Angle`, `Instant Combat Angle`, 시야를 확인합니다. |
| 가까이 접근해도 뒤쪽 타겟을 놓침 | `Close Detection`과 `Close Detect Distance`를 확인합니다. 의도적인 백스탭 NPC라면 OFF가 정상입니다. |
| 플레이어 총성이나 블록 작업에 반응하지 않음 | `Sound Detection`, 소리 종류별 거리, `Detect Distance`, `Sound Investigation`을 확인합니다. 크리에이티브·관전자 플레이어의 소리는 무시됩니다. |
| 발사 리듬이 이상함 | `RPM Mode`, `Fixed RPM` 또는 `RPM Min/Max`, 버스트 범위, 운용 총기의 원본 발사 모드·쿨다운을 확인합니다. 외부 연동은 총기가 지원하는 네이티브 발사 속도를 넘지 않습니다. |
| 명중률 상승이 진행되지 않음 | 타겟이 플레이어인지, 시야 안에 있는지, `Ramp Max Range` 안에서 `Min Target Speed` 이상으로 움직이는지 확인합니다. |
| 총이 빈 뒤 멈춤 | `Reload`, `Supply Ammo`, `Ammo Stock`, `Reload Type`, `Ammo-Aware Switching`, 근접/빈손 fallback을 확인합니다. |
| 설정한 피해·넉백·공격 속도가 나오지 않음 | `Gun`과 `Melee`의 `Gun/Weapon Spec` 또는 `Custom` 선택과 사용자 값을 확인합니다. |
| Better Combat 무기 모션이 나오지 않음 | Better Combat과 Mob Player Animator 설치, NPC의 `Better Combat Compatibility`, 해당 무기에 등록된 공격을 확인합니다. 재생할 수 없을 때 바닐라 주손 스윙이 나오는 것은 정상입니다. |
| Better Combat 호환 중 사용자 공격 속도가 적용되지 않음 | 호환이 켜지면 유효 무기 `ATTACK_SPEED`로 잠깁니다. `Custom` 공격 속도가 필요하면 `Better Combat Compatibility`를 끕니다. |
| 순찰 NPC가 벽에 붙거나 한 걸음씩 끊김 | `Default Walk Speed`, 순찰 지점, 수직 높이와 A* 도달 가능성을 확인합니다. 현재 0.3.4 JAR가 클라이언트와 서버 양쪽에 설치되었는지도 확인합니다. |
| 잘못된 타겟을 공격함 | 엔티티 ID 필터, 요구 태그, 거부 태그, 같은 팩션 태그 규칙을 지우고 하나씩 다시 추가합니다. |
| NPC가 전환 전 무기나 잘못된 아이템을 계속 들고 있음 | 양쪽이 모두 현재 0.3.4인지 확인하고 다시 저장합니다. TACZ·PointBlank·SuperbWarfare 어댑터가 지원하는 총기인지, 오프핸드 탄약 소품을 쓰지 않았는지 확인합니다. |
| `DW Pose Core`로 편집기가 열리지 않음 | 크리에이티브 모드인지, Steve/Alex CustomNPCs 플레이어 모델인지, NPC에서 12블록 안인지, 코어를 손에 들고 있는지 확인합니다. |
| 저장한 사용자 포즈가 보이지 않음 | `DW Npc Core > Pose`에서 해당 행동이 `Custom JSON`과 올바른 프로필을 가리키는지 확인합니다. 파일은 `config/dochi_warfare/poses/`에 있어야 합니다. |
| 풀 확률을 바꾼 뒤 저장되지 않음 | 각 행의 확률 합계를 `100%`로 맞추거나 `Equalize`를 누릅니다. 한 행을 수정해도 다른 행은 자동 재분배되지 않습니다. |
| 긴 방어구 풀의 아래 항목이 보이지 않음 | 방어구 풀 안에서 마우스 휠을 사용하거나 오른쪽 내부 스크롤바를 끕니다. 화면 전체가 잘리면 바닐라 `GUI Scale`도 조정합니다. |
| 경계 아이콘이 보이지 않음 | NPC별 `Alert Icons` 설정과 클라이언트 `dochi_warfare Config`의 마커 표시 설정을 확인합니다. |
| GUI가 왜곡되어 보임 | 바닐라 비디오 설정에서 `GUI Scale`을 조정한 뒤 다시 확인합니다. |
| 엄폐가 시작되지 않음 | 전역 `[experimentalCover].enabled`, NPC별 `Enable Cover`, 개별 트리거, 전투 페이즈, 탐색 반경, 쿨다운, 도달 가능한 차폐 지점이 있는지 확인합니다. |
| 엄폐 후 전투로 돌아오지 않음 | `Max Duration`, `Hold Time`, 피킹, 경로, 현재 0.3.4 설치 여부를 확인합니다. 엄폐는 가슴과 머리를 모두 보호해야 하며 첫 탐색이 실패하면 다른 도달 가능 후보를 짧게 재시도합니다. |
| 고용 확인 화면이 열리지 않음 | DW 관리 NPC여야 하며 `Hire available`이 켜져 있어야 합니다. 빈손이나 일반 상호작용 아이템을 사용하세요. `DW Npc Core`, `DW Mercenary Core`, CustomNPCs 상호작용 도구는 자체 편집 동작을 유지합니다. |
| 용병 GUI 클릭이나 툴팁 위치가 어긋남 | 양쪽 모두 현재 0.3.4을 사용합니다. 용병 설정, 확인 화면, 지휘 HUD는 화면 크기에 맞춘 스케일과 변환된 마우스 좌표를 사용합니다. |
| PointBlank 총기가 거부됨 | 지원되는 1.11.1 또는 2.1.0 하나만 설치합니다. 두 버전이 함께 감지되면 브리지가 비활성화됩니다. |
| SuperbWarfare 총기·차량을 사용할 수 없음 | [설치 표](#dochi-warfare/warfare-setup)의 로더별 지원 버전인지 확인합니다. |
| 차량 AI가 켜졌지만 이동하지 않음 | 플레이어 탑승자를 내리고, 호환 SuperbWarfare 버전, 이동 모드, 홈/목적지, 로드된 지형을 확인합니다. 헬리콥터·고정익은 충분한 상승·선회 공간이 필요합니다. |
| 차량 포탑이 타겟을 따라가지만 발사하지 않음 | `Weapons`에서 해당 무장이 ON인지, `Weapon use mode` 대상인지, 무장별 탄약·재장전·승무원 조건·최소/최대 사거리·포탑 상하각을 확인합니다. 너무 가까운 타겟은 기준 무장의 최소 사거리나 하향각 때문에 후퇴가 필요할 수 있습니다. |
| 차량이 짧은 원만 반복하거나 급출발·급정지함 | 현재 DWE 0.3.5이 양쪽에 설치되었는지 확인하고 Area Patrol 반경, 이동 속도, 도달 가능한 지형을 확인합니다. 0.2.9는 최근 구역을 피하는 분산 순찰점과 거리 기반 가속·제동을 사용합니다. |
| 승무원 페이지가 계속 로딩되거나 NPC를 태우지 못함 | `새로고침` 후 정확한 차량·좌석을 다시 선택합니다. NPC JSON 클론 또는 인벤토리의 유효한 NPC 소울스톤, 크리에이티브 권한, 64블록 이내 거리, 차량 팩션과 NPC의 비적대 관계가 필요합니다. |
| 부비트랩이 발동하지 않음 | `DW 부비트랩 코어`를 손에서 치우고 `활성`·`무장`, 소유자 통과, 쿨다운, 선택형 LRT 의존성을 확인합니다. |

## GUI 접근 문제

`DW Npc Core`는 크리에이티브 모드 편집 아이템이며 대상에 따라 동작이 다릅니다. DNPC 또는 CustomNPCs NPC는 NPC 설정, 지원 SuperbWarfare 차량은 차량 AI, 허공은 클론 보관함을 엽니다. NPC 편집기가 열리지 않으면 DNPC 또는 CustomNPCs NPC인지와 양쪽 설치를 확인하고, 차량 편집기가 열리지 않으면 호환 SuperbWarfare 버전을 먼저 확인하세요.

## 사격과 시야 문제

도치 워페어는 발사 직전에 최종 line-of-sight 검사를 합니다. NPC가 타겟을 감지하지만 쏘지 않는다면 열린 평지에서 순정 TACZ 총기로 먼저 테스트하세요. TACZ는 작동하지만 선택형 총기만 실패한다면 AI보다 어댑터 버전, 원본 쿨다운, 지원하지 않는 특수 사격 조건을 먼저 분리합니다.

`Detect Distance`는 최초 인식 거리입니다. `Max Distance`는 원거리 사격 거리입니다. 둘을 같은 값처럼 조정하지 마세요.

## 탄약과 재장전 문제

가장 흔한 탄약 문제는 실제 탄약 아이템과 DW 탄약 재고를 섞는 것입니다. NPC 오프핸드에 TACZ·PointBlank·SuperbWarfare 탄약이나 탄창을 넣지 마세요. `Ammo Stock`, `Supply Ammo`, 재장전 상태를 사용합니다.

진단 순서는 아래와 같습니다.

1. `Ammo Stock`을 `-1`로 둡니다.
2. `Reload`와 `Supply Ammo`를 ON으로 둡니다.
3. `Reload Duration Ms`를 `0`으로 두어 들고 있는 총기의 기본 재장전 시간을 사용합니다.
4. 타겟 하나로 다시 테스트합니다.

무한 재고에서는 작동하지만 유한 재고에서 실패한다면 NPC가 예비 탄 `0`에 도달했거나 재생 설정이 비활성일 가능성이 큽니다.

![재장전·예비 탄약을 확인하는 Ammo 화면.](assets/media/guides/warfare-031-neo1211/dw-ammo.png "Ammo Stock −1은 무한 예비 탄약입니다. Reload Duration Ms 0은 총기의 기본 재장전 시간을 사용합니다. NPC 손에 실제 탄약 아이템을 넣는 조작과 구분하세요.")

## 소리 감지 문제

0.2.9의 청각은 관리 총성, 재장전, 블록 소리, 엔티티 소리, 위치만 있는 월드 소리를 하나의 서버 판정 자극 시스템으로 처리합니다. 소리 시험은 서바이벌 플레이어로 진행하고, 타겟 감지와 소리 조사 설정을 따로 확인합니다. `Move To Source`가 켜져 있어도 이미 전투 중이거나 위치 고정 스탠스라면 이동하지 않는 것이 정상입니다.

## 순찰과 길찾기 문제

Area/Route 순찰은 `Default Walk Speed`로 활성 A* 경로를 유지합니다. 경로를 만들 수 없거나 끝까지 도달하지 못하면 제한된 횟수만 즉시 재시도하고, 계속 실패하면 해당 지점을 건너뜁니다. 장애물을 부수거나 벽으로 계속 밀어붙이는 동작은 정상 동작이 아닙니다.

한 블록 아래로 내려가지 못한다면 직접 Route 좌표의 Y가 실제 발 위치와 맞는지 확인하세요. 0.2.0은 주변의 설 수 있는 지면을 찾고 수직 거리도 도착 판정에 포함하지만, 낙하가 불가능한 울타리·막힌 공간·너무 좁은 발판까지 강제로 이동시키지는 않습니다.

## 피해 정책 문제

`Gun Spec`은 운용 총기의 원본 피해 동작을 유지하고, `Custom`은 이 NPC에 지원되는 DW 피해 오버라이드를 적용합니다. 근접 `Weapon Spec`은 아이템 능력치를 사용하며, 근접 `Custom`은 피해·넉백·초당 공격 횟수를 각각 지정할 수 있습니다. 잘못된 결과가 나오면 한 번에 한 정책만 `Custom`으로 바꿔 확인하세요.

`Better Combat Compatibility`가 켜져 있으면 공격 속도는 들고 있는 아이템의 유효 `ATTACK_SPEED`로 고정되고 `Overview`에는 `Weapon Spec (locked)`가 표시됩니다. 이전 빌드에서 무기 능력치가 적용되지 않았다면 클라이언트와 서버를 모두 현재 0.3.4로 맞춘 뒤 다시 확인하세요.

## 무기 전환과 근접 애니메이션 문제

애드온은 서버가 확인한 주손 상태를 클라이언트에 동기화합니다. 근접 무기 장착 결과가 예상과 다르면 공격을 먼저 내지 않고 장착을 재시도하므로, 전환 순간 공격이 잠깐 늦어질 수 있습니다. 전환 전 총기나 근접 무기가 계속 보인다면 양쪽 JAR 버전이 같은지 먼저 확인하세요.

Better Combat의 정확한 NPC 모션은 Better Combat과 Mob Player Animator가 모두 있을 때 재생됩니다. `Better Combat Compatibility`가 켜져 있어도 Mob Player Animator가 없거나 무기에 사용할 등록 모션이 없으면 바닐라 주손 스윙으로 전환됩니다.

## 포즈 편집 문제

`DW Pose Core`는 크리에이티브 모드의 제작자 도구이며 현재 Steve/Alex CustomNPCs 플레이어 모델만 지원합니다. 편집 중에는 코어를 주손이나 보조손에 계속 들고 NPC에서 12블록 안에 있어야 합니다.

`Save`는 포즈 JSON만 저장하고, `Save & Apply`는 저장한 뒤 현재 NPC의 사용자 평시 포즈로도 적용합니다. 행동별로 쓰려면 `DW Npc Core`의 `Pose` 카테고리에서 해당 행동을 `Custom JSON`으로 바꾸고 프로필을 선택한 뒤 NPC 설정을 저장하세요.

포즈 파일 위치는 다음과 같습니다.

```text
config/dochi_warfare/poses/
```

걷는 다리나 시선을 따라야 하는 머리 축까지 고정하면 동작이 굳어 보일 수 있습니다. 움직임을 계속 받아야 하는 축은 `Animation`으로 두고 직접 바꿀 축만 `Custom`으로 설정하세요.

## 타겟 규칙 문제

엔티티 ID 목록이 비어 있으면 관리 중인 CustomNPCs가 실제 CustomNPCs 팩션 적대를 상속할 수 있습니다. 그렇다고 수동적이거나 관계없는 엔티티가 자동 타겟이 되지는 않습니다. 엔티티 ID 목록이 채워지면 명시적 선택 규칙이 되며, 요구 태그와 거부 태그는 추가 필터로 적용됩니다.

확신이 없으면 설정 프로필을 내보낸 뒤 단순화하고, 테스트 후 다시 가져오세요.

## 성능과 로그

0.2.0은 긴 `Detect Distance`를 위해 공간 인덱스를 사용하고 이벤트 기반 청각으로 반복 스캔을 줄였습니다. 그래도 큰 `Detect Distance`, 큰 `Max Distance`, 넓은 타겟 목록, 많은 관리 NPC는 후보 필터링과 전투 작업을 늘릴 수 있습니다. 초기 테스트는 작게 유지하세요.

주손·무기 전환·엄폐·애니메이션 상세 추적은 디버그 로그에서만 출력됩니다. 문제를 재현할 때만 디버그 로그를 켜고, 확인 후에는 다시 낮춰 라이브 서버 로그를 읽기 쉽게 유지하세요.

---
title: 관리 총기 연동
slug: warfare-gun-integrations
order: 365
description: TACZ·PointBlank·SuperbWarfare 총기를 도치 워페어 공유 전투 컨트롤러로 운용합니다.
product: dochi-warfare
category: 총기 연동
section: integrations
status: Draft
version: 0.3.4
audience: 총기 NPC 제작자
tags:
  - TACZ
  - PointBlank
  - SuperbWarfare
---

[NPC 양손 사격 안내](#dochi-warfare/warfare-dual-wield)에서 TaCZ 권총 장착, 양손 프리셋, 사격과 한 손 재장전을 영상과 스크린샷으로 따라갈 수 있습니다.

DW 0.3.4는 Forge 1.20.1, NeoForge 1.21.1, Fabric 1.21.1용입니다. 차량 기능에는 별도 DWE와 SuperbWarfare가 필요합니다. 외부 모드는 [로더별 설치 안내](#dochi-warfare/warfare-setup)를 따르세요.

## 다른 모드의 총을 NPC에게 주기

지원되는 총기 모드를 설치하면 그 모드의 총도 DW의 **Gun** 목록에서 선택할 수 있습니다. 먼저 제작자 인벤토리에 실제 총 아이템을 넣고, DW Npc Core로 NPC를 열어 고릅니다. 오른쪽 미리보기와 **Stored gun**이 바뀌었는지 확인한 뒤 저장하세요.

![총기 아이템과 저장된 M4A1 풀을 보여 주는 Gun 화면.](assets/media/guides/warfare-031-neo1211/dw-gun.png "DW 0.3.1 / NeoForge 1.21.1 영문 화면. 위 아이콘은 제작자 인벤토리에서 선택할 총, 아래는 NPC에 저장할 총기 풀입니다. 이 예시는 M4A1 한 종류에 확률 100%를 준 상태입니다.")

DW에서 바꾸는 것은 NPC가 누구를 보고 언제 쏘고 재장전하는지입니다. 총의 모델·탄환·고유 소리와 지원하는 발사 방식은 원래 총기 모드의 것을 사용합니다. 따라서 다른 총으로 바꿀 때는 DW 설정뿐 아니라 그 총의 사거리·발사 간격·특수 조작 지원 여부도 확인합니다.

## 지원 어댑터

| 총기 시스템 | 요구 사항 | 유지되는 원본 동작 |
| --- | --- | --- |
| TACZ | Forge·NeoForge: 기존 TaCZ 연동과 1.2.0 지원. Fabric: TACZ Refabricated 0.7.1 및 1.2.0 지원 | 사격, 총기·재장전 상태, RPM, 총구 효과, 스택 저장 |
| PointBlank | 선택형 1.11.1 또는 2.1.0 중 하나 | 원본 탄환/히트스캔, 다중 펠릿 광선, 헤드샷, 거리 감쇠, 재장전 단계, 사운드, 렌더러 |
| SuperbWarfare | Forge 0.8.9 / 0.8.9.1 / 0.8.9.2, NeoForge 0.8.9.1 / 0.8.9.2 | 원본 사격, 재장전, 노리쇠, 탄환, 사운드, 열, 반동, 내구도, 모델, 부착물, 저장 |

TACZ 계열 모드는 계속 필요합니다. Player Animator는 Forge·NeoForge 클라이언트에서 필수이며 Fabric에서는 선택입니다. PointBlank·SuperbWarfare는 해당 Minecraft·로더에 맞는 실제 배포물이 있을 때만 사용하세요.

:::warning 버전 제한
PointBlank는 지원하는 1.11.1 또는 2.1.0 중 하나만 설치합니다. SuperbWarfare는 위 표의 로더별 버전을 사용합니다.
:::

## 외부 총기 설정

1. 먼저 현재 로더에서 지원하는 일반 TACZ 또는 TACZ Refabricated 총기로 NPC의 기본 사격을 확인합니다.
2. 지원되는 선택 총기 모드 버전 하나를 클라이언트와 서버에 설치합니다.
3. 제작자 인벤토리에 원본 총기 아이템을 넣습니다.
4. `DW Npc Core`로 NPC를 열고 `Gun`에서 아이템을 선택합니다. 여러 총을 넣었다면 확률 합계를 100%로 맞추거나 `Even`을 누릅니다.
5. 첫 테스트는 `Ammo Stock: -1`, `Reload Duration Ms: 0`, 단순하고 보이는 타겟을 사용합니다.
6. 저장 후 원본 렌더링과 사격을 확인하고 유한 탄약, 풀, 사용자 RPM, 고급 AI를 추가합니다.

지원 아이템은 랜덤 원거리 무기 풀에서도 섞어 쓸 수 있습니다. 특수 사격·근접 전용 등 지원하지 않는 총기는 불완전하게 제어하지 않고 거부합니다.

## RPM, 재장전, 탄약

UI의 `RPM Mode: TACZ Native` 라벨은 호환을 위해 유지됩니다. 선택형 어댑터에서는 네이티브 모드가 운용 총기의 지원 발사 속도를 해석합니다. 고정·랜덤 RPM도 원본 쿨다운을 넘지 않으며, 원본 총기가 쿨다운으로 발사를 거부해도 DW 발사 기회를 추가로 소모하지 않습니다.

`Reload Duration Ms: 0`은 운용 총기의 원본 빈 탄창 또는 전술 재장전 시간을 사용합니다. 양수는 수동 오버라이드입니다. 예비 탄약은 항상 DW `Ammo Stock`에서 나오므로 NPC 오프핸드에 TACZ·PointBlank·SuperbWarfare 탄약이나 탄창을 넣지 마세요.

## 안전 거부 문제 해결

TACZ는 작동하지만 외부 총기만 실패한다면 다음 순서로 확인합니다.

1. 어댑터의 정확한 버전을 확인합니다.
2. PointBlank 두 브랜치가 함께 설치되었다면 하나를 제거합니다.
3. 특수 사격·근접 전용 절차가 없는 일반 총기로 테스트합니다.
4. 네이티브 RPM, 무한 예비 탄약, 열린 시야를 사용합니다.
5. 서버 로그에서 지원하지 않는 총기나 버전 안내를 확인합니다.

호환되지 않는 연동을 높은 RPM, 오프핸드 탄약, 대체 렌더러로 우회하지 마세요.

---
title: DRM NPC 아이콘과 JSON 규칙
slug: dwa-npc-icons
order: 1450
description: 상점 공통 간판을 적용한 뒤 특정 상인 한 명만 다른 그림으로 바꿉니다.
product: dochi-world-atlas
category: 공유 장소와 서버 운영
section: server
status: 사용 안내
version: 0.1.4
audience: 제작자와 서버 운영자
---

## 모든 상점의 기본 아이콘 정하기

NPC 아이콘 편집에는 DRM이 필요합니다. 26.3에서는 [DNPC](#dochi-npc-core/npc-core-setup)로 NPC를 배치합니다. 권한 레벨 2 이상으로 서버 설정에서 작업하세요.

1. **O → Server settings → General → Show DRM NPC icons → Apply**. 바꾼 값을 적용한 뒤 **Map icon editor**를 엽니다.
2. **Defaults by type → NPC Shop JSON → Choose icon**. **Default icons by type**을 켜고 [Nikoichu](https://nikoichu.itch.io/pixel-icons)의 내장 아이콘 1,476개 중 검색이나 RPG 필터로 간판을 고릅니다.
3. **Size**는 8–64 사이에서 16, **Tint**는 파란색 `4AB7FF`로 설정합니다. **Minimap**과 **World map**을 켜고 이름도 보이려면 **Show name**을 켭니다. 미리보기를 보고 **Save and apply**합니다. 실제 상점 JSON을 적용한 NPC로 확인하세요.

## 특정 파일이나 상인만 바꾸기

| 범위 | 방법 |
| --- | --- |
| JSON | **Add JSON exception → JSON rules → DRM JSON type → JSON file**. Find로 파일을 고릅니다. 공란은 그 타입 전체입니다. Priority가 가장 높은 규칙을 적용합니다. 값이 같으면 목록에서 먼저 나온 규칙을 씁니다. |
| DNPC | **Addons → Map icon → Selected NPC**. 아이콘을 켜고 전용 그림을 정해 NPC 편집기의 **Save**를 누릅니다. 이 저장은 해당 개체만 바꿉니다. |
| NPC Basic (이전 버전 전용) | **Map icon → Custom NPC icon**. 기본 편집기 상단에서 저장합니다. |

다른 상점은 규칙을 복제한 뒤 파일과 우선순위를 바꿉니다. **Use default icon for this type**으로 해당 규칙에 타입 그림을 다시 적용합니다. 등록된 NPC 적용 대상만 목록에 나오며 Cobblemon Editor가 있으면 트레이너·Poké Mart·Nurse Joy 등도 고를 수 있습니다.

예를 들어 모든 상점에 금색 간판을 주고, 생선 가게 파일만 고른 규칙에는 물고기 그림과 우선순위 20을 줍니다. 파일을 비운 상점 규칙이 우선순위 10으로 있어도 생선 가게에는 물고기가 뜹니다. 그 상인에게 전용 그림을 지정하면 물고기 대신 전용 그림이 보입니다.

## 조건이 겹칠 때

- 전체 표시 꺼짐, NPC 숨김, DRM 표시 조건 미충족이면 표시하지 않습니다. 개별 **Show**는 일치 규칙의 꺼짐만 덮어쓸 수 있습니다.
- NPC 전용 → 일치 규칙 → 타입 기본 → 기본 NPC 순입니다. 일반 타입끼리는 퀘스트 → 텔레포터 → 상점 → 대화 순입니다.

## 실시간 아이콘이 보이는 범위

서버는 같은 차원에서 로드된 반경 4,096블록 이내 NPC를 가까운 순서로 최대 512개까지 기본 1초 간격으로 갱신합니다. 언로드되면 마지막 위치가 남지 않습니다. 고정 안내는 [공유 장소](#dochi-world-atlas/dwa-places)를 쓰세요.

Xaero’s Minimap, Xaero’s World Map, JourneyMap 6는 각각 독립적으로 NPC 아이콘을 연동합니다. 선택한 지도가 요구하는 라이브러리를 설치하세요. Xaero Fair Play에서는 미니맵 레이어가 숨겨집니다. 그림이 빠지면 [파일과 복구](#dochi-world-atlas/dwa-files)를 확인하세요.

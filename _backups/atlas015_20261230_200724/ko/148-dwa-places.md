---
title: 공유 장소 등록과 지도 저장
slug: dwa-places
order: 1440
description: 청크가 내려가도 남는 시장 표식을 만들고 플레이어 화면에서 확인합니다.
product: dochi-world-atlas
category: 공유 장소와 서버 운영
section: server
status: 사용 안내
version: 0.1.4
audience: 제작자와 서버 운영자
---

## 운영자로 시장 등록하기

공유 장소는 두 내장 지도에 고정된 X/Z로 표시됩니다. 시장 건물에는 공유 장소를, 이동하는 상인에게는 [실시간 NPC 아이콘](#dochi-world-atlas/dwa-npc-icons)을 쓰세요.

1. 권한 레벨 2 이상으로 대상 차원에 들어갑니다. `[` 키 또는 **M → Places → Edit**으로 열고 상단에 **Save map**이 있는지 확인하세요.
2. 확대한 뒤 빈 지점을 우클릭합니다. **Place name**에 Market을 입력하고 **Place icon**에서 상점 그림을 고릅니다. 이름 아래 X/Z를 확인하세요.

![예시 상점은 X −8, Z 3에 있습니다. Unsaved changes가 보이는 동안은 다른 플레이어에게 반영되지 않습니다.](assets/media/guides/dwa-013/shared-place-editor.mp4 "예시 상점은 X −8, Z 3에 있습니다. Unsaved changes가 보이는 동안은 다른 플레이어에게 반영되지 않습니다.")

## 저장 후 확인하기

**Save map**을 누르고 **Map saved to the server for this dimension.** 응답을 확인합니다. 같은 차원에서 **M → Places**를 열고 Market을 골라 **Ping here**로 내 목적지를 지정합니다. [일반 지도 화면](#dochi-world-atlas/dwa-maps)과 비교하세요.

- 기존 장소를 선택해 이름·그림을 바꾸거나 **Delete**하고 다시 저장합니다. 저장 전 닫으면 변경을 버릴지 묻습니다.
- 현재 차원만 저장합니다. 이름은 공백만 쓸 수 없고 최대 64자입니다. 차원당 128곳까지지만 전체 프로필이 64KiB에 먼저 도달할 수 있습니다.

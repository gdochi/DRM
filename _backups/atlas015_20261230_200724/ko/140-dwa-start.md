---
title: DWA 설치와 첫 길찾기
slug: dwa-start
order: 1400
description: DWA를 설치하고 지도를 열어 돌아올 야영지에 핑을 찍습니다.
product: dochi-world-atlas
category: 지도와 탐험
section: explore
status: 사용 안내
version: 0.1.4
audience: 플레이어와 제작자
---

**Dochi's World Atlas (DWA)** 하나로 월드맵과 미니맵을 열고, 주변 생물을 확인하고, 야영지로 돌아갈 길을 표시할 수 있습니다.

![갈림길에서 방향을 바꾸면 오른쪽 위 미니맵의 화살표가 회전합니다. 지도 위쪽은 항상 북쪽입니다.](assets/media/guides/dwa-013/minimap.mp4 "갈림길에서 방향을 바꾸면 오른쪽 위 미니맵의 화살표가 회전합니다. 지도 위쪽은 항상 북쪽입니다.")

## 설치와 MapIcon Integration 교체

| Minecraft | 로더 | Java |
| --- | --- | --- |
| 1.20.1 | Forge | 17 |
| 1.21.1 | Fabric / NeoForge | 21 |
| 26.3 | Fabric / NeoForge | 25 |

1. 기존 프로필과 탐험 지형을 백업합니다. 클라이언트와 서버의 mods 폴더에서 예전 MapIcon Integration JAR을 뺍니다.
2. 클라이언트와 서버에 버전과 로더에 맞는 `dochi_world_atlas-0.1.4-*.jar`를 넣습니다. Fabric에서는 Fabric API도 설치합니다.
3. [CurseForge](https://www.curseforge.com/minecraft/mc-mods/dochi-s-world-atlas)에는 예전 파일도 있습니다. 모드 목록에서 ID가 `dochi_world_atlas`인지 확인합니다. 두 모드를 동시에 설치하지 마세요.

새 프로필은 두 지도가 모두 켜져 있습니다. **O**에서 개인 설정을 열고 **General → Use personal settings**를 켭니다. **World map → Enable world map**과 **Minimap → Show minimap**에서 쓸 지도만 켜고 **Apply**를 누르세요. 영상은 영어 UI로 촬영한 예시 월드입니다. 영상의 시장과 퀘스트는 직접 만드는 예제입니다.

## 야영지를 떠나기 전에

1. 모닥불을 조준하고 **G**를 누릅니다. 멀리 걸어가면 핑이 미니맵 가장자리에서 야영지 방향을 가리킵니다.
2. **M → My pings**에서 방금 찍은 핑을 골라 이름을 야영지로 바꿉니다. **M**으로 닫고 미니맵 표식을 따라 돌아오세요. 거리는 월드맵에서 확인할 수 있습니다.
3. **O**로 설정을 엽니다. 키가 겹치면 **조작 → 키 설정 → Dochi's World Atlas**에서 바꾸세요. `[` 키는 운영자의 공유 장소 편집 키입니다.

## 필요한 기능만 더하기

- [지도와 동굴](#dochi-world-atlas/dwa-maps) · [개인 핑](#dochi-world-atlas/dwa-pings) · [레이더](#dochi-world-atlas/dwa-radar) — DWA 단독
- [퀘스트북과 NPC](#dochi-world-atlas/dwa-drm-quests) — DRM 퀘스트와 [NPC 아이콘](#dochi-world-atlas/dwa-npc-icons)을 쓰려면 DRM을 추가합니다. Xaero’s Minimap, Xaero’s World Map, JourneyMap 6는 각각 선택 사항입니다.
- [FTB Quests](#dochi-world-atlas/dwa-ftb) · [Cobblemon](#dochi-world-atlas/dwa-textures) — 사용 중인 환경에서 해당 모드를 설치한 경우에만 연동됩니다.
- [이전 설정과 저장 경로](#dochi-world-atlas/dwa-files) · [서버 정책](#dochi-world-atlas/dwa-policy)

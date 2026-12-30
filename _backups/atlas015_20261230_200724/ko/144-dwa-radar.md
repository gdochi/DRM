---
title: 엔티티 레이더와 아이콘
slug: dwa-radar
order: 1420
description: 미니맵은 적대 몹만, 월드맵은 주변 생물 전체를 표시합니다.
product: dochi-world-atlas
category: 지도 꾸미기와 레이더
section: display
status: 사용 안내
version: 0.1.4
audience: 플레이어와 제작자
---

## 지도별로 대상 나누기

1. **O → Entities → Map to edit → Minimap → Mobs on minimap → Hostile only**.
2. **Map to edit → World map → Mobs on world map → All**. 동물을 찾을 땐 **Non-hostile only**, 숨기려면 **Off**입니다. 다른 플레이어는 **General → Show nearby players**에서 따로 켭니다.
3. **Entity marker size → Apply**. 기본 크기는 미니맵 50%, 월드맵 75%입니다. 내 표시와 별개로 각각 최대 150%까지 조정합니다.

![오른쪽 미리보기에서 50%와 75%일 때 돼지와 좀비 크기를 비교합니다.](assets/media/guides/dwa-013/entity-icons.mp4 "오른쪽 미리보기에서 50%와 75%일 때 돼지와 좀비 크기를 비교합니다.")

## 기호 읽는 법

| 표시 방식 | 보이는 결과 |
| --- | --- |
| Auto mob icons | 지정한 그림 → 종류별 그림 → 분류 기호 |
| PNG or symbol | 직접 지정하거나 팩에 넣은 PNG가 없으면 분류 기호 |
| Category symbols | 같은 분류에 하나의 기호 사용. 적대 몹은 해골 |
| Colored dots | 빨강은 적대 몹, 초록은 육상 동물, 파랑은 수중 생물, 주황은 탈것, 보라는 주인이 있는 생물 |

**Icon border** — Gold (default) / None / Category color / Dark border / Map theme.

![405개 엔티티 ID 중 바닐라 90종입니다. [내 PNG로 바꾸기](#dochi-world-atlas/dwa-textures)](assets/media/dwa-vanilla.png "405개 엔티티 ID 중 바닐라 90종입니다. [내 PNG로 바꾸기](#dochi-world-atlas/dwa-textures)")

## 근처 몹이 안 보일 때

5틱마다 클라이언트가 추적하는 반경 128블록 안의 개체를 확인합니다. 지도당 최대 128개입니다. 지상과 지하를 구분하며 투명 개체, 관전자, 갑옷 거치대, 드롭 아이템, 발사체와 일부 다중 부위는 기본 제외합니다. [DRM NPC](#dochi-world-atlas/dwa-npc-icons)는 별도 표시 조건을 따릅니다.

수평으로 가까워도 발 높이 차이가 지상 20블록, 지하 6블록을 넘으면 표시하지 않습니다. 통로 사이에 바닥이 있어도 숨겨질 수 있습니다. BattleWorks 몹은 연결한 NPC 기능이나 전용 아이콘이 없고 서버 표시 조건을 통과하면 일반 레이더에 나올 수 있습니다.

내장 그림은 마인크래프트와 아래 모드의 일부 엔티티에 대응합니다. 설치 가능한 로더와 게임 버전은 각 모드에서 확인하세요.

- Alex’s Mobs · Alex’s Caves · Naturalist · Critters and Companions · Aquaculture · Ecologics
- Ice and Fire · Cataclysm · Mowzie’s Mobs

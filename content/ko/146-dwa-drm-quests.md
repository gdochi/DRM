---
title: DRM 퀘스트 수락부터 보고까지
slug: dwa-drm-quests
order: 1430
description: 표식에서 퀘스트북을 열고 HUD로 길을 찾으며 목표에 좌표를 연결합니다.
product: dochi-world-atlas
category: 퀘스트 추적
section: quests
status: 사용 안내
version: 0.1.5
audience: 플레이어와 제작자
---

## 강 건너 감시탑 찾아가기

1. **O → World map → Show DRM quest locations automatically → Apply**. DRM을 설치하고 방문 목표가 있는 퀘스트를 진행하는 월드에서 따라 하세요.
2. **M** → 아이콘이나 이름을 클릭합니다. 오른쪽 패널에 마우스를 올리고 휠로 설명·진행도·보상을 읽습니다. 같은 X/Z 블록에 겹치면 **Prev / Next**로 넘깁니다.

![Across the River에서 Journal을 누르면 DRM 퀘스트북이 열립니다. 감시탑 방문 진행도는 아직 0/1입니다.](assets/media/guides/dwa-013/drm-quest-journal.mp4 "Across the River에서 Journal을 누르면 DRM 퀘스트북이 열립니다. 감시탑 방문 진행도는 아직 0/1입니다.")

**Track quest**를 누르고 지도를 닫으면 HUD에 최대 세 목적지의 방위와 수평 거리가 보입니다. 0m여도 도착 처리가 안 되면 높이와 목표 조건을 확인하세요.

![E는 동쪽입니다. 다리를 건너 감시탑에 도착하면 안내가 사라집니다. Pin으로 따로 저장한 핑은 별개입니다.](assets/media/guides/dwa-013/drm-quest-tracking.mp4 "E는 동쪽입니다. 다리를 건너 감시탑에 도착하면 안내가 사라집니다. Pin으로 따로 저장한 핑은 별개입니다.")

월드맵이나 DRM 목표 목록에서 **Journal**을 눌러 일지를 엽니다.

## 표식과 표시 조건

| 설정 | 표시되는 조건 |
| --- | --- |
| Available quests | 노란 느낌표. 로드되고 나에게 보이는 NPC 대화의 `quest_start` 동작에 연결됩니다. |
| Active objectives | 현재 수행 가능한 방문·처치·아이템 목표입니다. 몹이나 아이템 ID만으로 좌표를 추측하지 않습니다. |
| Turn-in locations | 녹색 물음표. 보고 가능한 NPC의 `quest_turn_in` 동작에 연결됩니다. |

대화 선택지 조건은 실제 대화 때도 적용됩니다. **Stop tracking** 후 진행 장소가 남으면 **Tracked quests only**를 켜세요. **Quests on world map**과 **Quests on minimap**은 별개입니다. 패널과 버튼이 없으면 **Show quest details on click**을 확인하세요.

**Quest icons**에서 **Map theme**을 고르면 프레임에 맞춰 그림이 달라집니다. 방문 표식은 Modern에서 핀, FPS에서 조준선, Medieval에서 성탑, Fantasy에서 별, Cobblemon에서 볼입니다. **Tinted symbols**를 고르면 **Quest symbol color**로 색을 바꿀 수 있습니다. 기존 그림은 **Classic**입니다.

**M → Quests**가 비어 있으면 개인 핑, 진행 목표, 월드맵 퀘스트 표시가 허용됐는지 확인하세요. 서버가 추적 전용을 강제하면 먼저 퀘스트를 추적해야 합니다. HUD에는 추적하는 목적지만 뜨며 지도에 수락 장소가 보이는 것만으로는 안내가 시작되지 않습니다.

## 제작자용 JSON 참고

DRM 처치·아이템 목표 객체 안에 아래 필드를 추가합니다. 완료 판정은 DRM이 담당합니다. 플레이어별로 현재 차원의 장소를 최대 128개까지 받습니다.

```json
{
  "atlasLocation": {
    "dimension": "minecraft:overworld",
    "position": [120, 64, -80],
    "radius": 8
  }
}
```

퀘스트 전체를 숨길 때는 `visibility.showOnMap = false`로 설정하고, 목표 하나만 숨길 때는 해당 객체에 `"showOnMap": false`를 추가하세요.

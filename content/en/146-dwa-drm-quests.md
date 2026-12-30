---
title: Track DRM quests on the map
slug: dwa-drm-quests
order: 1430
description: Open a quest from its marker, follow the HUD and add locations to objectives.
product: dochi-world-atlas
category: Quest tracking
section: quests
status: Guide
version: 0.1.5
audience: Players and creators
---

## Cross the river

1. **O → World map → Show DRM quest locations automatically → Apply**. Use a world with DRM and an active location objective.
2. **M** → Click the icon or its name. Scroll over the panel for description, progress and rewards. Use **Prev / Next** if quests share an X/Z block.

![Journal opens Across the River in the DRM quest book. The watchtower is still at 0/1.](assets/media/guides/dwa-013/drm-quest-journal.mp4 "Journal opens Across the River in the DRM quest book. The watchtower is still at 0/1.")

**Track quest** → Close the map. The HUD lists up to three destinations with compass directions and horizontal distances. At 0 m, check the height and the actual objective.

![Follow E over the bridge. The tracker disappears at the watchtower. A private Pin lasts independently.](assets/media/guides/dwa-013/drm-quest-tracking.mp4 "Follow E over the bridge. The tracker disappears at the watchtower. A private Pin lasts independently.")

Open **Journal** from the world map or the DRM objective list.

## Read the markers

| Setting | When it appears |
| --- | --- |
| Available quests | Yellow ! at a loaded, visible NPC linked to `quest_start` |
| Active objectives | Ready to visit, hunt or collect at a known location. A mob or item ID alone gives no coordinates. |
| Turn-in locations | Green ? at a visible NPC linked to `quest_turn_in` |

Dialogue conditions still apply. **Stop tracking** can leave an active site visible. Enable **Tracked quests only** to hide the others. **Quests on world map** and **Quests on minimap** work separately. **Show quest details on click** controls the panel and actions.

In **Quest icons**, **Map theme** follows the frame. **Tinted symbols** unlocks **Quest symbol color**. Choose **Classic** for the original icons.

If **M → Quests** is empty, verify that personal pings, active objectives and world map quests are allowed. With **Tracked quests only** forced on, track the quest first. The HUD only guides you to tracked destinations. A marker offering a quest does not start tracking it.

## Creator reference

Merge this field into a DRM kill or item objective. DRM still checks completion. The server sends up to 128 locations in your dimension.

```json
{
  "atlasLocation": {
    "dimension": "minecraft:overworld",
    "position": [120, 64, -80],
    "radius": 8
  }
}
```

Hide a whole quest with `visibility.showOnMap = false` or one objective with `"showOnMap": false`.

---
title: Beekeeping, fishing and unloaded schedules
slug: npc-core-nature-travel
order: 1513
description: Set up nature jobs and check what unloaded scheduling and experimental Create train travel can do.
product: dochi-npc-core
section: editor
category: NPC Core
status: Guide
version: 0.1.6
tags:
  - dnpc
  - schedule
---

## Set up a beekeeper or fisher

1. Add a job to a time slot in **Schedule** and choose **Beekeeper** or **Fisher**. Set the **Work area** to include the hives or water accessible from land.
2. Beekeepers use full vanilla beehives or nests. Equip shears in the main hand for honeycomb or put empty glass bottles in NPC storage for honey bottles. The default requires campfire smoke below the hive. With full storage the worker waits.
3. Fishers need a main-hand fishing rod and a clear view of water. Edit the minimum and maximum waits. A line and bobber appear when the NPC casts. Shallow or obstructed water can rule out vanilla treasure loot.
4. Make room in NPC storage and configure chest delivery if needed. Use **Save to NPC**, then check harvesting, retrieval or delivery during the scheduled slot. These two jobs need a loaded NPC and work area.

![A beekeeper job with Honeycomb and Honey bottle in the harvest menu.](assets/media/guides/four-mods-20261129/dnpc-beekeeper.png "DNPC 0.1.4 / NeoForge 1.21.1, English UI. Choose a harvest in Job settings and set the work area with Target and Area radius.")

![The saved fishing schedule and its minimum wait.](assets/media/guides/four-mods-20261129/dnpc-fisher.png "DNPC 0.1.4 / NeoForge 1.21.1, English UI. Set the fishing wait in ticks.")

## Set up an unloaded schedule

- **Run day cycle while chunks are unloaded** is off by default for each NPC. Enabling it allows time-slot changes and movement on verified routes. Work that changes real blocks or inventories depends on its area's and integration's execution conditions.
- Use **World NPC Management** to see an unloaded NPC's last position and status or pause it. If a destination is blocked or a route is missing, test the actual route while the area is loaded.
- Create train travel is experimental. Select train travel in the schedule, then configure the actual train, stations and routes in **Train and stations**, **Boarding route** and **Alighting route**. Check boarding and alighting before testing unloaded travel.
- Unloaded Create parcel delivery and Stock Ticker ordering cover Forge 1.20.1, NeoForge 1.21.1 and Fabric/NeoForge 26.3. See [Create job setup](#dochi-npc-core/npc-core-create-start) for environment and job requirements.

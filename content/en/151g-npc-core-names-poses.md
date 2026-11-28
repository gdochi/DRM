---
title: Name pools and built-in poses
slug: npc-core-names-poses
order: 1511
description: Choose an individual name, configure shared names for new NPCs and assign poses to actions and schedules.
product: dochi-npc-core
section: editor
category: NPC Core
status: Guide
version: 0.1.6
tags:
  - dnpc
  - animation
---

## Pick names and manage the shared pools

- On a placed NPC, type in **Identity → Name** or open the magnifier beside it and select a language pool and name. Use **Save to NPC**. **Title** is a separate field.
- To manage random names for new NPCs, use the DNPC Core in the air, then open **Name pools** in global settings. Add, remove or edit entries in each language and choose **Apply**. The spawn policy can use a chosen language or follow the interface language. Placed NPCs keep their names.
- In **Appearance & Model**, open a folder in the local PNG picker to search within it. Click the path bar to return to a parent. GeckoLib geometry and animation have their own pickers. Pokémon species search is available with compatible Cobblemon on Forge 1.20.1 and Fabric/NeoForge 1.21.1.

## Assign a pose to an action

1. For a humanoid NPC, open **Animation** and pick the row to change. For example, open **Global default** on the idle row and find **Sit**. Use the search and playback filter to narrow the list. Other built-in poses include **Crawl**, **Lie Down**, **Hug** and three dances.
2. Use **Save to NPC**, then check the idle NPC in the world. Return the row to **Global default** to inherit the shared mapping. **Use default poses** controls whether actions without individual overrides use global poses.
3. To use a pose only at a particular time, choose a time slot and activity in **Schedule**, then select its pose. The activity can inherit the NPC's mapping. For a GeckoLib model, **Animation** exposes clips from the selected animation file.

See [schedules and travel](#dochi-npc-core/npc-core-schedules) for adding and saving time slots.

![Find Sit for Idle and inspect the seated character in the NPC preview.](assets/media/guides/four-mods-20261129/dnpc-pose-picker.mp4 "DNPC 0.1.6 / NeoForge 1.21.1, English UI. The Idle pose is selected in the Animation draft.")

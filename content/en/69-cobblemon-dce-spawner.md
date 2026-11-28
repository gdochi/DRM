---
title: Build grass encounters with DCE Spawner
slug: cobblemon-dce-spawner
order: 568
description: Set up wild Pokémon, hidden trainers, pre-battle scenes and introductions in the DCE Spawner.
product: drm-cobblemon-editor
section: operations
category: DCE Spawner
status: Guide
version: Fabric / NeoForge 0.3.2
tags:
  - cobblemon
  - spawner
---

## Spawn wild Pokémon in grass

![Open a placed DCE spawner and switch to Encounters.](assets/media/guides/four-mods-20261129/dce-spawner-encounter.mp4 "DCE 0.3.2 / NeoForge 1.21.1, English UI. Set the encounter type with Encounter mode.")

1. Place a **DCE Spawner** from Creative. Its block ID is `cobble_npc_core:npc_spawner`. Hold the DCE Core and right-click the spawner to edit.
2. In **Encounters**, choose **Wild Pokémon**. Enter two corners or select the region in the world. Both corner blocks count. Include short or tall grass in the area.
3. Set the species, level range, weight and chance per step. In **Spawn**, check the cooldown and maximum simultaneous spawns.
4. Save. Bring a battle-ready party and walk between grass blocks inside the region. A Pokémon appears in nearby grass. Check its name, level and HP in the battle HUD.

![Walk through the prepared grass and enter a battle with a wild Shinx.](assets/media/guides/four-mods-20261129/dce-wild-encounter.mp4 "DCE 0.3.2 / Fabric 1.21.1, English UI. Actual entry into a configured grass encounter and battle.")

![The HP bar of the wild Shinx after it took a hit.](assets/media/guides/four-mods-20261129/dce-wild-hud.png "DCE 0.3.2 / Fabric 1.21.1 in-game check. The opponent’s HP at the upper right shows 99% after the attack.")

## Add a hidden trainer and an introduction

- For **Hidden Trainer**, save a [Battle Scheduler](#drm-cobblemon-editor/cobblemon-battle-scheduler) file with the **Command** trigger and select that file in **Encounters**. The trainer appears in a nearby clear space and uses the scheduler's actor, party and rematch settings.
- Set **Battle Presentation** and **Intro Scene** for an encounter. The scene plays first, then the presentation, then battle. A hidden trainer can inherit each setting from its scheduler. A wild Pokémon can follow its species presentation rule.
- If the spawner is hidden in **Effects**, an authorized editor holding the core can find its cyan outline. Existing DRM spawner blocks use DRM for editing.

Encounter settings are saved in the world's `data/dce_spawner_encounters/<namespace>/<dimension>/<x>_<y>_<z>.json`. After editing the file on the server, reload its spawner chunk.

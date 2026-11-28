---
title: Summon mobs and build presets
slug: battleworks-mob-presets
order: 218
description: Summon a built-in mob and reuse its model, battle pattern, loot, health, and idle movement.
product: mob-editor
section: start
category: BattleWorks
status: Guide
version: 0.1.9
tags:
  - battleworks
  - presets
---

## Summon your first mob

1. Use the **BattleWorks Wand** in Creative or run `/dochi_battleworks` as an operator. With DRM installed, you can also open **BattleWorks → Mob Presets** in the editor selector.
2. Select **Stone Gate Sentinel** in **Mob Presets**. Check the model preview and its linked **Battle Pattern**.
3. Choose **Summon in World**. You can summon the same mob by command. This example places it five blocks ahead in the direction you are looking.
4. Switch to Survival in a test area and approach to see its attacks. **Tendril Host** illustrates independent head and left-arm breaks. **Lernaean Hydra** grows heads. Use Tab to find IDs in the summon command.

```text
/dbw mob summon dochi_battleworks:stone_gate_sentinel ^ ^ ^5
```

![Browse models in Mob Presets and summon Tendril Host in the world.](assets/media/guides/four-mods-20261129/battleworks-mob-presets.mp4 "NeoForge 1.21.1, English UI. Open Mob Presets from the selector, compare models and summon Tendril Host.")

## Author a preset and edit placed mobs

1. Choose **Create New**, give the draft a unique namespaced **Preset ID**, and select entries in **Models** and **Battle Patterns**. Open a folder first to limit the search to that location.
2. Choose the default **BattleWorks** mob or **Dochi NPC** when a compatible DNPC installation is available. For a BattleWorks mob, **Loot Table ID** can point to a registered server loot table.
3. Use **Stats & Movement** to set maximum health and idle behavior. **Wander** uses a radius around the spawn point. **Patrol** uses a list of relative X,Z points. The idle speed multiplier applies outside combat.
4. **Save** before summoning. The editor prompts about unsaved changes before switching presets. To change a single placed BattleWorks mob, open it through DRM **NPC Basic** and use **Apply to This Mob**.

The server stores presets under `config/dochi_rpg_maker/mobs/battleworks_presets/`. Continue with [hit regions and part breaks](#mob-editor/battleworks-hit-regions) or [saving combat files](#mob-editor/battleworks-files).

TaCZ-specific bullet and firing actions and Ashline Marshal's gun pattern use a compatible TaCZ installation on Forge 1.20.1 or Fabric/NeoForge 1.21.1. New installations start with Battle Lock-On off. Open BattleWorks settings from the loader's **Mods** list to enable it. On Fabric, open mod settings through Mod Menu.

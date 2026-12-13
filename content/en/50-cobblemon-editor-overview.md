---
title: Create Pokémon NPCs
slug: cobblemon-editor-overview
order: 500
description: Choose trainers, Pokémon shops, healers or starter NPCs.
product: drm-cobblemon-editor
category: Overview
section: overview
status: Draft
version: Fabric / NeoForge 0.3.4
audience: Creators building Cobblemon NPCs and shops
tags:
  - cobblemon
  - customnpcs
  - overview
---

## Try the current features

In Creative or as an operator, run `/dce` or use **DCE Core** (`dochi_cobblemon_editor:dce_core`) from its Creative tab. DCE bundles its own core. Existing DRM spawners and items and DRM-backed DNPC binding use their respective installed mods.

In 0.3.4 you can choose what the AI knows about its opponent for each trainer round. Editor settings and GUI Maker now offer eight additional texture themes, including Cobblemon Style.

- [Current installation](#drm-cobblemon-editor/cobblemon-editor-setup)
- [Spawn NPCs and Pokémon with DCE Spawner](#drm-cobblemon-editor/cobblemon-dce-spawner)
- [Ride, place and tune Cobblebikes](#drm-cobblemon-editor/cobblemon-cobblebike)
- [Cobblephone contacts and calls](#drm-cobblemon-editor/cobblemon-phone)
- [Save Poké Ball design templates](#drm-cobblemon-editor/cobblemon-pokeball-editor)
- [Pokémon hand-in and external quests](#drm-cobblemon-editor/cobblemon-trainer-quests)
- [AI and battle rules](#drm-cobblemon-editor/cobblemon-battle-rules)

See [badge creation](#drm-cobblemon-editor/cobblemon-badges) and [acquisition presentations](#drm-cobblemon-editor/cobblemon-badge-presentations) for those workflows.

![Run dce in the game to open DCE’s editor selector.](assets/media/guides/four-mods-20261129/dce-standalone-menu.mp4 "DCE 0.3.2 / NeoForge 1.21.1, English UI. The built-in DCE Core selector.")

## What would you like to make?

| Goal | Tool |
| --- | --- |
| A trainer with a Pokémon party | **Cobblemon Editor → Trainer** |
| A Pokémon that fights directly | **Cobblemon Editor → Pokemon Itself** |
| Pokémon sales, trades and auctions | **PokéMart Editor** |
| Party healing | **Nurse Joy Editor** |
| Choosing a first Pokémon | **Starter Selector Editor** |
| An entrance before a battle | **Battle Presentation Maker** |

Right-click air with the DRM Core and choose a tool under **Add-on**. Create NPCs with DNPC or CustomNPCs.

![Actual editor for the trainer’s Pokémon party.](assets/media/guides/cobble-029-neo1211/cobble-party.png "Choose species and level, configure the battle, then apply it to an NPC. Version 0.2.9 / NeoForge 1.21.1, English UI.")

## Start with one trainer

Follow [installation and the first battle](#drm-cobblemon-editor/cobblemon-editor-setup). Give the trainer one Pokémon, save, apply to an NPC and talk with both hands empty.

Then choose [parties and rounds](#drm-cobblemon-editor/cobblemon-trainer-editor), [AI and mechanics](#drm-cobblemon-editor/cobblemon-trainer-ai-party-items) and [battle rules](#drm-cobblemon-editor/cobblemon-battle-rules).

## Add dialogue and rewards

Add a pre-battle greeting or give rewards after post-battle dialogue. See [conditions and after-actions](#drm-cobblemon-editor/cobblemon-conditions-rewards-pokemon).

Set rematch availability and waiting periods in [encounters and rematches](#drm-cobblemon-editor/cobblemon-encounters-rematches).

## Several roles on one NPC

Empty-hand interaction may open dialogue or a shop first. Use a **go_battle** action in dialogue to start its battle. **Shift+right-click** accesses dedicated roles when another applied role takes the normal interaction.

Using separate NPCs for your first roles makes the interaction easier to follow.

## Supported environments and installation

Install **DCE** and **Cobblemon** for the same loader on **Minecraft 1.21.1 / Java 21**. On Fabric, install the required Fabric API and use Mod Menu to open settings. On NeoForge, use the built-in Mods list. In multiplayer, match loader and mod files on the server and clients.

[Current installation](#drm-cobblemon-editor/cobblemon-editor-setup)

---
title: Spawn NPCs and Pokémon with DCE Spawner
slug: cobblemon-dce-spawner
order: 568
description: Spawn DNPC templates or wild Pokémon and configure grass battles in DCE 0.3.3.
product: drm-cobblemon-editor
section: world-tools
category: DCE Spawner
status: Guide
version: Fabric / NeoForge 0.3.3
tags:
  - cobblemon
  - spawner
---

## Place the spawner and choose a mode

1. Place a **DCE Spawner** (`cobble_npc_core:npc_spawner`) from the Creative tab. With editing permission, right-click it while holding **DCE Core**.
2. Choose **Spawn Target** and check **Spawn Method**. The first setup tab changes with the combination.
3. After entering the source and trigger settings, turn on **Spawner enabled** and select **Save Spawner**. The world keeps using the previous settings until you save.

| Goal | Spawn Target | Spawn Method | Setup tab |
| --- | --- | --- | --- |
| Place a saved shopkeeper, trainer or other NPC | NPC | Regular Spawn | NPC Sources |
| Make selected wild Pokémon appear in the world | Pokémon | Regular Spawn | Pokémon Sources |
| Start a wild battle as a player steps through grass | Pokémon | Grass Encounter | Wild Pokémon Setup |

![Switch between NPC sources, regular Pokémon spawning and grass encounters in 0.3.3.](assets/media/guides/dce-033/spawner-modes.mp4 "DCE 0.3.3 / NeoForge 1.21.1, English UI. Enter Shinx in Pokémon Sources and find the area and chance fields for a grass encounter.")

## Spawn a saved DNPC template

1. Save an NPC as a template in DNPC. For a trainer, attach its party, battle settings and presentation before saving the template.
2. Choose **NPC → Regular Spawn → NPC Sources**. Select **Add NPC Source**, search for the template and choose the entry marked **DNPC Template**. The same list can show DCE saved NPCs and filled Soul Stones.
3. In the assigned roster, select an NPC to adjust its weight. A greater weight gives that source a larger share of each spawn roll.
4. Set the trigger and spawn position under **Spawn**. To test **When target enters**, leave the radius and walk back in. A spawned trainer uses its linked battle settings and presentation.

## Spawn Pokémon into the world

Under **Pokémon → Regular Spawn → Pokémon Sources**, set the species, minimum and maximum levels, and weight. Use the species picker or an installed ID such as `cobblemon:shinx`. Levels range from 1 to 100 and weights from 1 to 1000. Leave unused rows blank. A Shinx row with weight 3 and a Pidgey row with weight 1 are drawn in a 3:1 ratio. Regular spawning places Pokémon in the world without opening a battle automatically.

For the first test, use level ground near the player and set **Wave size** and **Max active** to 1. Save, activate the trigger and look for a Pokémon with the configured species and level range.

| Setting | What it controls |
| --- | --- |
| Mode | Continuous, nearby target, target entry or redstone pulse |
| Cooldown / Max active / Wave size | Time between activations in ticks, simultaneous spawn limit, and spawns per activation |
| Target radius | Distance around the spawner used to find eligible targets |
| Offset X/Y/Z / Random radius | Spawn position relative to the block and the random radius around that position |
| Conditions / Effects | Target conditions, block visibility and spawn effects |

## Start a wild battle in grass

1. Choose **Pokémon → Grass Encounter → Wild Pokémon Setup**. Enter world X/Y/Z under **First corner** and **Second corner**, or use **Select area in world**. Both corner blocks are included and must be within 32 blocks of the spawner on each axis. Include the height of the short or tall grass the player will walk through.
2. Fill in species, levels and weights. **Encounter chance per step (%)** accepts 1–100. Use 100 when checking the area, then lower it for normal play. The chance determines whether an eligible step triggers. Weights determine which species is selected once it does.
3. Under **Timing**, check the cooldown and maximum simultaneous wild spawns. Optionally set **Battle presentation** and **Pre-battle scene**. When both are set, the scene plays first, followed by the presentation and battle.
4. Select **Save Spawner**. In Survival, bring a battle-ready party and walk between grass blocks. Check the opponent’s name, level and HP in battle.

![Walk through a prepared grass patch and enter a battle with a wild Shinx.](assets/media/guides/four-mods-20261129/dce-wild-encounter.mp4 "Actual wild battle entry, captured in DCE 0.3.2 / Fabric 1.21.1 with the English UI.")

![Check the wild Shinx’s HP after it takes a hit.](assets/media/guides/four-mods-20261129/dce-wild-hud.png "DCE 0.3.2 / Fabric 1.21.1. The opponent’s name, level and HP appear at the upper right.")

In the world selector, right-click once for corner A and again for B. Choose **Apply** or press Enter to return. The editor fills all six coordinate fields.

## Existing hidden trainers and older worlds

A hidden trainer spawner saved in 0.3.2 opens as **Hidden Trainer (Legacy)** in 0.3.3. **Trainer Encounter Setup** uses an enabled **Command** [Battle Scheduler](#drm-cobblemon-editor/cobblemon-battle-scheduler) file with a valid actor and profile in the same dimension. Keep the legacy mode selected when editing a block that should keep using it. For a new trainer, spawn its template with **NPC → Regular Spawn** and use the trainer’s own encounter conditions to start the battle.

An editor holding the core can locate a spawner hidden under **Effects** by its cyan outline. For the older DRM block, see [DRM spawners and clones](#drm-cobblemon-editor/cobblemon-clone-library-spawner). DCE saves encounter and Pokémon source settings under the world’s `data/dce_spawner_encounters/<namespace>/<dimension>/<x>_<y>_<z>.json`. Reload the spawner’s chunk after editing its server file directly.

## Troubleshoot spawning and battles

| Symptom | What to check |
| --- | --- |
| The DNPC template is missing | Check that DNPC is installed and the template is saved on this server, then reopen the spawner. |
| The spawner still runs in the previous mode | Select **Save Spawner** and check the save status and **Spawner enabled**. |
| Walking through grass does not start a battle | Check Survival mode, your battle-ready party, the area’s Y coordinates, cooldown and per-step chance. |
| Regular spawning stops | Check redstone and target conditions, **Max active**, and space at the spawn point. |

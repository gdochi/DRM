---
title: Spawn NPCs and Pokémon with DCE Spawner
slug: cobblemon-dce-spawner
order: 568
description: Spawn trainers, configure triggers and manage active NPCs. Set up regular Pokémon spawning and wild battles in grass.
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
3. After changing the mode or trigger, check **Spawner enabled** and select **Save Spawner**. Adding or removing an NPC source and selecting **Save Weight** update the server immediately.

| Goal | Spawn Target | Spawn Method | Setup tab |
| --- | --- | --- | --- |
| Place a saved shopkeeper, trainer or other NPC | NPC | Regular Spawn | NPC Sources |
| Make selected wild Pokémon appear in the world | Pokémon | Regular Spawn | Pokémon Sources |
| Start a wild battle as a player steps through grass | Pokémon | Grass Encounter | Wild Pokémon Setup |

![Switch between NPC sources, regular Pokémon spawning and grass encounters in 0.3.3.](assets/media/guides/dce-033/spawner-modes.mp4 "DCE 0.3.3 / NeoForge 1.21.1, English UI. Enter Shinx in Pokémon Sources and find the area and chance fields for a grass encounter.")

## Spawn your first trainer

1. Create a DNPC and enable **Trainer Battle** in DCE’s **Trainer Editor**. Set up a **vs Trainer** party, choose **Interaction**, and select **Apply** on the NPC. Assign a battle presentation if you want one. Interact with the original NPC with empty hands to check the setup. [Set up your first trainer](#drm-cobblemon-editor/cobblemon-editor-setup)
2. Reopen the same NPC in the DNPC editor and use **Save to NPC → Save As** to save a template named `route_trainer`. When updating its appearance or party, apply the edits to the original NPC before saving the template again. [Save a DNPC template](#dochi-npc-core/npc-core-templates)
3. Open **NPC → Regular Spawn → Spawn** on the spawner. For a trail-side test, choose **While target is nearby** and set **Target radius** to 8, **Max active** to 1, and **Cooldown (ticks)** to 200. Use **Offset X/Y/Z** to put the trainer’s feet on level ground, set **Random radius** to 0, and select **Save Spawner**.
4. Under **NPC Sources → Add NPC Source**, search for the template and add the entry marked **DNPC Template**. The same list can show DCE **Saved NPC** entries and **Filled Soul Stone** items. Adding a source enables the spawner.
5. Bring a battle-ready party into the trigger radius in Survival. When the trainer appears, interact with empty hands to start the battle. The spawn trigger and the trainer’s battle trigger are separate settings.

![Register a trainer template, spawn it in the world and manage the active NPC.](assets/media/guides/dce-033/spawner-trainer-workflow.mp4 "DCE 0.3.3 / NeoForge 1.21.1 in-game recording. Add the template, trigger spawning in Survival, save the weight, then enable Remove when inactive and disable the spawner to retire the trainer.")

![Select route_trainer in the DNPC template picker.](assets/media/guides/dce-033/spawner-trainer-template.png "DCE 0.3.3 / NeoForge 1.21.1, English UI. Find the saved trainer template and add it to the spawner.")

![Trail Trainer appears by the path after spawning.](assets/media/guides/dce-033/spawner-trainer-world.png "DCE 0.3.3 / NeoForge 1.21.1. The trainer appears when the Survival player enters the trigger radius.")

## Set triggers and manage spawned trainers

| Trigger under **Spawn** | When trainers spawn |
| --- | --- |
| **Continuous** | Refills one NPC at a time as slots open up, subject to the cooldown. Enable **Require target** to also require an eligible player in range. |
| **While target is nearby** | Refills one NPC at a time while an eligible player is in range. |
| **When target enters** | Attempts a wave of up to **Wave size** when the zone changes from empty to occupied by an eligible player. Leaving and re-entering won’t trigger another wave while another eligible player remains. |
| **On redstone pulse** | Attempts a wave of up to **Wave size** each time redstone switches from off to on. Holding a lever on triggers it once. |

- Use **Conditions → Use conditions** to filter eligible players. Creative and Spectator players do not count. **Max active** caps concurrent spawns in each mode.
- To mix several trainers, set **Weight** for each row in **NPC Sources** and select **Save Weight**. Two sources with weights of 300 and 100 yield a 3:1 selection ratio. Changes affect future spawns. Use **Remove NPC** to drop one source. **Remove All** appears when two or more sources are assigned.
- Check **Active spawns** and **Last state** for the current count and latest result. To stop new spawns, turn off **Spawner enabled** and save. To retire existing spawns as well, enable **Remove when inactive**, or use **Remove All** to clear the source list too. Pulse mode does not support **Remove when inactive**. If a battle locks an active trainer, try again once it ends.

![Check the active trainer and save the source weight.](assets/media/guides/dce-033/spawner-trainer-management.png "DCE 0.3.3 / NeoForge 1.21.1, English UI. Active spawns shows 1 when the weight is saved at 300.")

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
| A trainer appears but the battle does not start | Check that you applied **Trainer Battle** and **Interaction** on the original NPC before saving the template. Bring a battle-ready party and interact with the spawned NPC with empty hands. |

---
title: Install and Make Your First Battle
slug: cobblemon-editor-setup
order: 510
description: Give an NPC one Pokémon and start a battle with the player.
product: drm-cobblemon-editor
category: Setup
section: setup
status: Draft
version: Fabric / NeoForge 0.3.3
audience: Server operators and first-time creators
tags:
  - setup
  - fabric
  - npc
---

## Install and open standalone DCE 0.3.3

Install **DCE** and **Cobblemon** for the same loader on **Minecraft 1.21.1 / Java 21**. On Fabric, install the required Fabric API and use Mod Menu to open settings. On NeoForge, use the built-in Mods list. In multiplayer, match loader and mod files on the server and clients.

In Creative or as an operator, run `/dce` or use **DCE Core** (`dochi_cobblemon_editor:dce_core`) from its Creative tab. DCE bundles its own core. Existing DRM spawners and items and DRM-backed DNPC binding use their respective installed mods.

To edit a built-in Cobblemon trainer, right-click it with DCE Core or use `/dce editor <target>`. DRM Core also works when installed. Use **Apply** on the toolbar to update the trainer, then test its party and rules. The exercise below uses DRM with DNPC.

**After updating to 0.3.3**, open existing spawners and check their target and method. Get Cobblebike kits and the installer from the Creative tab, and open the editor from `/dce` to tune riding performance.

[Spawn NPCs and Pokémon with DCE Spawner](#drm-cobblemon-editor/cobblemon-dce-spawner) · [Ride, place and tune Cobblebikes](#drm-cobblemon-editor/cobblemon-cobblebike)

![Run dce in the game to open DCE’s editor selector.](assets/media/guides/four-mods-20261129/dce-standalone-menu.mp4 "DCE 0.3.2 / NeoForge 1.21.1, English UI. The built-in DCE Core selector.")

## Make the first trainer

1. Place an NPC. Start with [DNPC](#dochi-npc-core/npc-core-setup) if you need one.
2. Use DCE Core in the air, then choose **Trainer Editor** in the selector.
3. Start from the initial party or use **Create New**. Under **Battle Config → General**, enable **Trainer Battle** and choose **Battle type → vs Trainer**.
4. Choose one Pokémon and its level under **Pokemon Party**.
5. Use **Singles** and the **Interaction** trigger.
6. **Save As** `custom/first_trainer.json`.
7. Right-click the NPC with the DRM Core and choose **vs Trainer → your file → Apply vs Trainer**. Check the name under **APPLIED JSON** on the right.
8. Put a battle-ready Pokémon in your own party, empty both hands and talk to the NPC.

![General settings for a first trainer.](assets/media/guides/cobble-029-neo1211/cobble-config.png "Check Trainer Battle and battle type under Battle Config → General. Name source chooses the profile name or the applied NPC name.")

![Trainer file successfully attached in NPC Apply.](assets/media/guides/cobble-029-neo1211-flow/cobble-trainer-applied.png "Cobblemon Editor 0.2.9, DRM 0.3.1 and DNPC 0.1.3 / NeoForge 1.21.1. Applying custom/guide_trainer.json placed guide_trainer under vs Trainer on the right. Saving a document and binding an NPC are separate steps.")

## Battle the Pokémon itself

Choose **Battle type → vs Cobblemon**, then set species, appearance and level. Save under a different name and apply through **vs Cobblemon** in NPC Apply. This Pokemon Itself type uses one Pokémon per round.

## Do changes need another Apply?

Changing Pokémon, levels or other contents in the same file with **Save** updates the next interaction. Apply again after changing the file name or NPC role.

Use `/drm reload` after editing files outside the game.

## If the battle does not open

| Problem | Check |
| --- | --- |
| Editor missing | Match the DCE and Cobblemon loader and try /dce |
| NPC does nothing | Enabled Trainer, saved file applied and both hands empty |
| Dialogue/shop opens first | Connect its dialogue with go_battle or use another NPC |
| Player-party error | A battle-ready Pokémon is in your party |

Continue with [parties, rounds and rewards](#drm-cobblemon-editor/cobblemon-trainer-editor).

## Watch the battle start
![Choose battle in the applied trainer's dialogue, watch its entrance and enter an actual battle.](assets/media/guides/runtime-videos-20261106/trainer-battle-start.mp4 "Cobblemon Editor 0.2.9 · DRM 0.3.1 · DNPC 0.1.3 · Cobblemon 1.8.4 / NeoForge 1.21.1, English UI. A prepared example: dialogue → go_battle → presentation → battle screen.")

Once the first battle opens, add a gym goal with [badge rewards](#drm-cobblemon-editor/cobblemon-badges).

---
title: File Paths and Troubleshooting
slug: cobblemon-files-troubleshooting
order: 550
description: Find addon JSON files, protect defaults, understand NPC interaction priority, and run release checks.
product: drm-cobblemon-editor
category: Operations
section: operations
status: Draft
version: Fabric / NeoForge 0.3.3
audience: Server operators and content publishers
tags:
  - paths
  - troubleshooting
  - release
---

In Creative or as an operator, run `/dce` or use **DCE Core** (`dochi_cobblemon_editor:dce_core`) from its Creative tab. DCE bundles its own core. Existing DRM spawners and items and DRM-backed DNPC binding use their respective installed mods.

[Current installation](#drm-cobblemon-editor/cobblemon-editor-setup) · [Spawn NPCs and Pokémon with DCE Spawner](#drm-cobblemon-editor/cobblemon-dce-spawner) · [Ride, place and tune Cobblebikes](#drm-cobblemon-editor/cobblemon-cobblebike) · [Cobblephone contacts and calls](#drm-cobblemon-editor/cobblemon-phone)

## Check the saved file and NPC binding first

**Save As stores a server file; NPC Apply attaches a role to a world NPC.** If the file exists but the NPC is unchanged, check its selected role and source path. Apply Trainers through [NPC Apply’s vs Trainer](#drm-cobblemon-editor/cobblemon-trainer-editor); roles such as Starter Selector provide their own Apply to NPC button.

![Starter Selector saved as custom/village_starters.json.](assets/media/guides/cobble-029-neo1211/cobble-starter-save.png "Cobblemon Editor 0.2.9 / NeoForge 1.21.1. Current File on the left and Saved below confirm the file save. This belongs under starter_selectors, a different domain from Trainer files.")

## Save-path map

All server-edited JSON starts under `config/dochi_rpg_maker`.

| Path | Content |
| --- | --- |
| `cobblemon/trainers/` | Trainer parties, rounds, encounters, conditions, and rewards |
| `cobblemon/pokemon_itself/` | Single-Pokémon battles and NPC appearance |
| `cobblemon/battle_presentations/` | Pre-battle timeline presentations |
| `cobblemon/pokemarts/` | Sales, Trade, and Auction shop documents |
| `cobblemon/nurse_joy/` | Nurse Joy documents |
| `cobblemon/starter_selectors/` | Starter Selector documents |
| `cobblemon/entity_clones/` | Addon Clone Library compatibility store |
| `npc_spawner/entity_clones/` | DRM Core NPC Spawner clone store |
| `gui/` | PokéMart and Starter Selector in-game layouts |
| `cobblemon/_migration_backups/` | Backups made when canonical defaults are safely upgraded |

`Save As` accepts a relative path within the current domain. Saving trainer path `custom/gym/leader.json` creates:

```text
config/dochi_rpg_maker/cobblemon/trainers/custom/gym/leader.json
```

## Defaults and samples

First launch installs trainer and encounter samples, champion parties, Pokemon Itself samples, battle-presentation presets and samples, PokéMart role samples, and role-specific runtime GUIs.

Missing files are installed without overwriting user content. A known canonical default is upgraded only when its current hash exactly matches a recognized untouched older version. Before replacement, the addon creates:

```text
config/dochi_rpg_maker/cobblemon/_migration_backups/canonical_defaults_<timestamp>/
```

:::warning Keep user content separate
Defaults and samples are starting points. Save project content under a user path such as `custom/` so addon updates and authored content remain clearly separated.
:::

## NPC right-click priority

Normal runtime interaction uses a main-hand right-click while both hands are empty.

| Priority | Attached role | Result |
| --- | --- | --- |
| 1 | DRM Dialogue or DRM NPC Shop | The DRM dialogue or shop owns the interaction |
| 2 | PokéMart | Opens the PokéMart in-game screen |
| 3 | Trainer or Pokemon Itself | Opens the battle confirmation |
| 4 | No addon role | Passes to another mod or normal CustomNPCs interaction |

A core item or another setup tool keeps its own editing path, so it does not open the battle prompt. Empty both main hand and offhand during runtime tests.

## Common problems

### The file saved, but the NPC did not change

File-based Trainer, Pokemon Itself, PokéMart, Nurse Joy, and Starter Selector bindings track their original JSON path. Confirm that the NPC is bound to the file you edited, then open a new runtime request. Use `/drm reload` after editing files outside the game. Apply again when changing the source path or role.

### The file is missing from Load

- Match the current editor domain to the actual folder.
- Trainers belong in `trainers/`; Pokemon Itself documents belong in `pokemon_itself/`.
- Confirm the file has a `.json` extension.
- If files were edited outside the game, use DRM's reload workflow or restart the server safely.

### Empty-hand interaction does not open a battle

- Empty both hands.
- Confirm Trainer or Pokemon Itself data is applied to the NPC.
- Check whether DRM Dialogue, DRM NPC Shop, or PokéMart owns the interaction first.
- Confirm the player is not already in a Cobblemon battle.
- Confirm another player's battle has not reserved the NPC.

### Vision or Radius does not trigger

- Creative and Spectator players are excluded from automatic detection.
- Confirm the trigger is not still `Interaction`.
- Check Vision Distance, Vision Angle, Radius, and Line of Sight.
- Check round conditions, rematch limits, and cooldown.
- Check Chase Max Distance and Duration.
- Max Distance compares the NPC's and target player's current positions every server tick; the captured home point is used only by Return Home and Battle Positioning.

### A Battle Presentation does not load

- Use a path relative to `battle_presentations/`.
- Keep layer IDs unique.
- Use valid Minecraft resource IDs for textures and sounds.
- Keep Start Tick at or below End Tick and both inside Duration.

### PokéMart payment fails

- Match Currency Provider to the installed mod or DRM currency.
- Install CobbleDollars before using `cobbledollars`.
- For item currency, match item ID and optional NBT exactly.
- Check whether Interaction Conditions block access.

## Pre-release checklist

1. Start a server and a clean client instance without dependency errors.
2. Confirm defaults and samples install into a fresh config.
3. Save, apply, enter, and finish one Trainer battle and one Pokemon Itself battle.
4. Test Interaction, Vision, and Radius with a Survival-mode player.
5. After win, loss, and flee, verify NPC appearance, position, sound, and player Pokémon state restore correctly.
6. Test presentation playback, skipping, battle music, small GUI Scale, and different aspect ratios.
7. Test Sales, Trade, and Auction before and after a server restart.
8. Include user JSON and `_migration_backups` in the server backup policy.
9. Confirm the release JAR is `dochi_cobblemon_editor-0.2.6-fabric-1.21.1.jar` or `dochi_cobblemon_editor-0.2.6-neoforge-1.21.1.jar` for the selected loader; the internal mod ID remains `cobble_npc`.

## Trainer identity and quest backups

`cobblemon/trainer_registry.json` and `cobblemon/trainer_registry.initialized` preserve trainer identity. Back them up with trainer profiles, quest packs, and world player progress. Matching filenames or NPC display names alone do not identify the same trainer.

The current Trainer/Pokemon Itself codec uses schema 23. Older documents load through compatibility conversion; documents without an identity start unlinked. Link the identity in the editor instead of manually changing only the schema number.

## Checking copied inventory data

After copying from `My Inventory`, save and reload the trainer and check the item name and custom data. If a quantity edit appears to lose those details, check whether you created a plain Item ID entry instead, then select the original stack again. A copy rejected for invalid or oversized data is not added to the document.

---
title: Filter the entity radar
slug: dwa-radar
order: 1420
description: Keep hostiles on the minimap and show all nearby mobs on the world map.
product: dochi-world-atlas
category: Map styles and radar
section: display
status: Guide
version: 0.1.4
audience: Players and creators
---

## Set a filter per map

1. **O → Entities → Map to edit → Minimap → Mobs on minimap → Hostile only**.
2. **Map to edit → World map → Mobs on world map → All**. Use **Non-hostile only** to look for animals or **Off** to hide mobs. **General → Show nearby players** is separate.
3. **Entity marker size → Apply**. The default is 50% on the minimap and 75% on the world map. Each goes up to 150% independently of your marker.

![Compare the pig and zombie at 50% and 75% in the preview.](assets/media/guides/dwa-013/entity-icons.mp4 "Compare the pig and zombie at 50% and 75% in the preview.")

## Choose what the symbols mean

| Markers | Result |
| --- | --- |
| Auto mob icons | Custom icon → species sprite → category symbol |
| PNG or symbol | Assigned or pack PNG, then category |
| Category symbols | One symbol per group, such as a skull for enemies |
| Colored dots | Red for hostiles, green for land animals, blue for aquatic life, orange for vehicles and purple for owned creatures |

**Icon border** — Gold (default) / None / Category color / Dark border / Map theme.

![90 vanilla sprites from the 405 supported entity IDs. [Use your own PNG](#dochi-world-atlas/dwa-textures).](assets/media/dwa-vanilla.png "90 vanilla sprites from the 405 supported entity IDs. [Use your own PNG](#dochi-world-atlas/dwa-textures).")

## Why a mob disappears

Every five ticks the radar checks entities already tracked by your client within 128 blocks. Each map shows up to 128. Surface and underground layers are separate. Invisible entities, spectators, armor stands, drops, projectiles and extra body parts are normally excluded. [DRM NPCs](#dochi-world-atlas/dwa-npc-icons) have their own visibility rules.

Check height as well as distance. The vertical limit is 20 blocks above ground and 6 underground. A floor between two tunnels can also hide a marker. A BattleWorks mob with no linked NPC action or custom icon can appear on radar if the server lets you see it.

The bundled sprites cover Minecraft and the following mods where available.

- Alex’s Mobs · Alex’s Caves · Naturalist · Critters and Companions · Aquaculture · Ecologics
- Ice and Fire · Cataclysm · Mowzie’s Mobs

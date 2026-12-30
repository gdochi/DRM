---
title: DRM NPC icons and JSON rules
slug: dwa-npc-icons
order: 1450
description: Give every shop the same sign and override one merchant without changing the rest.
product: dochi-world-atlas
category: Shared places and server settings
section: server
status: Guide
version: 0.1.4
audience: Creators and operators
---

## Start with a shop type

Install DRM for the NPC editor. On 26.3 use [DNPC](#dochi-npc-core/npc-core-setup) as the NPC provider. Work in server settings with operator level 2 or higher.

1. **O → Server settings → General → Show DRM NPC icons → Apply**. Open **Map icon editor** after applying changes.
2. **Defaults by type → NPC Shop JSON → Choose icon**. Enable **Default icons by type**. Choose from 1,476 [Nikoichu](https://nikoichu.itch.io/pixel-icons) icons using search or the RPG filter.
3. **Size** 8–64 · **Tint** `4AB7FF` · **Minimap** / **World map** / **Show name**. Preview the result and choose **Save and apply**. Check an NPC with a shop actually assigned.

## Override one file or one NPC

| Scope | Action |
| --- | --- |
| JSON | **Add JSON exception → JSON rules → DRM JSON type → JSON file**. Pick the file with Find. Blank matches the entire type. Highest Priority wins, then first in the list. |
| DNPC | **Addons → Map icon → Selected NPC**. Turn on the icon, choose the artwork and press **Save** in the NPC editor. This changes just this actor. |
| NPC Basic (legacy versions only) | **Map icon → Custom NPC icon**. Use the main editor's Save button. |

For another shop, duplicate the rule, change its file and review its priority. **Use default icon for this type** restores the type artwork for that rule. Only registered NPC targets appear. Cobblemon Editor can add trainer, Poké Mart and Nurse Joy roles.

Try a market with two shop files. Set the whole type to a gold sign, then choose just the fish shop file in a rule with priority 20. Give that rule a fish. A second, blank-file rule at priority 10 can match both shops, but the fish wins at the fish shop. A personal icon on its merchant still takes precedence.

## Which icon wins?

- Global off, a hidden NPC or failed DRM visibility conditions suppress the marker. Explicit **Show** can override a disabled matching rule only.
- Custom NPC → matching rule → type default → fallback NPC. Among standard types, quest precedes teleporter, shop and dialogue.

## Where live icons appear

The server updates up to 512 loaded NPCs in the same dimension within 4,096 blocks, nearest first, normally once a second. Unloaded NPCs leave no last position. For a permanent landmark use [Places](#dochi-world-atlas/dwa-places).

Each of Xaero’s Minimap, Xaero’s World Map and JourneyMap 6 can display integrated NPC icons independently. Install the libraries required by that map. Xaero Fair Play suppresses the minimap layer. For missing artwork see [files and recovery](#dochi-world-atlas/dwa-files).

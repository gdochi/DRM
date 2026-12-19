---
title: Custom PNGs and Cobblemon
slug: dwa-textures
order: 1425
description: Replace a pig sprite, add per-mod defaults and distinguish forms and shiny Pokémon.
product: dochi-world-atlas
category: Map styles and radar
section: display
status: Guide
version: 0.1.4
audience: Players and creators
---

## Give pigs a custom icon

1. Put a transparent square PNG in your resource pack at `assets/pack/textures/pig.png` and enable the pack on each client. The server shares the path only.
2. **M** → Hover over a pig to read its ID. Open **O → Entities → Edit entity textures**.
3. **Entity ID** → `minecraft:pig` · **Texture PNG path** → `pack:textures/pig.png`. Check the preview, click **Select**, then **Apply**. Test with **Auto mob icons** or **PNG or symbol**.

Both maps use the same list of up to 128 IDs. Use **Next entry** or the saved list to edit one. **Delete → Apply** removes the override. Use lowercase names and avoid `..`

## Resource pack paths

`assets/dochi_world_atlas/textures/radar/`

| Target | Relative path |
| --- | --- |
| `example:forest/deer` | `example/forest/deer.png` |
| Mod fallback | `example/_default.png` |
| Bundled cow | `species/minecraft/cow.png` |
| `cobblemon:pokemon/eevee` | `cobblemon/pokemon/eevee.png` |

## Cobblemon

With Cobblemon installed, hover on the world map for the Pokédex number and key. A species key overrides `cobblemon:pokemon`.

Search order for a shiny form — `species_form_shiny.png` → `species_form.png` → `species_shiny.png` → `species.png`.

Replace species and form with their lowercase names, using underscores for spaces. Omit the normal form. DWA includes no Pokémon artwork. Without a sprite you see the primary type and species name. A gold star marks a shiny.

For example, use `eevee_shiny.png` and `eevee.png`. For an extra species `addon:example` use `addon/example.png`. DWA also looks for matching files under `assets/cobblemon/textures/gui/pokemon/` and `assets/cobblemon/textures/sprites/`.

## Data pack filters

`data/dochi_world_atlas/tags/entity_type/radar/` uses `entity_types` on Forge 1.20.1.

`hide.json` wins over `include.json`, `friendly.json`, `hostile.json`, `icon_only.json`. Tags cannot override invisibility or server NPC restrictions. Example for an optional entity in the include list

```json
{"values":[{"id":"example:forest/deer","required":false}]}
```

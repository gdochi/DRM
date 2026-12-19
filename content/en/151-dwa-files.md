---
title: Profiles, migration and troubleshooting
slug: dwa-files
order: 1455
description: Locate server profiles, client pings, map tiles and external images. Recover a conflicting save.
product: dochi-world-atlas
category: Shared places and server settings
section: server
status: Guide
version: 0.1.4
audience: Creators and operators
---

## What to back up

| Owner | Path | Contents |
| --- | --- | --- |
| Server | `config/dochi_world_atlas/default.json` | Initial profile, settings and shared places |
| Server | `config/dochi_world_atlas/active.txt` | Active JSON filename |
| Client | `config/dochi_world_atlas/client/display.json` | Personal display choices |
| Client | `config/dochi_world_atlas/client/pings/` | Saved pings and destination |
| Client | `dochi_world_atlas_cache/` | Explored terrain |
| DRM | `config/dochi_rpg_maker/assets/textures/icons/` | Server PNGs and bundled `nikoichu/` |

Back up the entire profile folder, DRM assets and world data together. Per-NPC settings live with the entity. Client pings and terrain are separated by account, server address or single-player world folder, and dimension.

## Upgrading from MapIcon

For each missing new folder DWA reuses its old counterpart in place. Check both before creating an empty folder.

- `config/dochi_mapicon_integration/` → `config/dochi_world_atlas/`
- `dochi_mapicon_cache/` → `dochi_world_atlas_cache/` · Reads `.dmi` tiles, preferring newer `.dwa` tiles.
- Key bindings, individual NPC data and legacy pack paths remain readable. Use `dochi_world_atlas` for new packs. Rebuild Java addons against `net.dochi.worldatlas`.

Server names ignore case. The default port `25565` and an omitted port identify the same server. Other ports have separate caches. When DWA finds an older tile under a previous spelling of the address, it copies the tile and keeps the original.

## Save the right profile

**Load** opens a draft. **Save and apply** and **Save as and apply** both activate the saved profile. Check **Active**. If another operator changed the profile or NPC, note your edits before **Reload saved settings**. Reloading discards the draft. Reselect the NPC and reapply only the intended changes.

If an NPC icon fails to save, the server keeps the previous profile. Check the active filename before retrying. Each profile holds up to 128 JSON rules and 64 dimension charts within the 64 KiB limit.

## Troubleshooting

- **Forge 1.20.1** — Update both ends before saving a large map. Client and server must both support split requests.
- If a ping file is unreadable, the next save backs it up with a `.bak` suffix.
- **M / O** — Check key conflicts, client and server JARs, then [server policy](#dochi-world-atlas/dwa-policy). If both maps are off, exploration stops.
- **PNG** — For [DRM NPCs](#dochi-world-atlas/dwa-npc-icons) put `vendor.png` in the icons folder and choose **External images** or enter `dochi_rpg_maker:textures/icons/vendor.png`. Use a static PNG, ideally 32×32 or 64×64, up to 1024×1024. Reload resource packs after replacing a texture at the same ID.
- Old terrain after a world reset — Quit the game. Back up the active terrain cache and move it aside before exploring again. Keep the original until you verify the new map.
- `recovered.json` — Inspect the server log and repair a copy of the invalid profile. Check its size and image paths before applying it.

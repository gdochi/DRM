---
title: Personal settings and server policy
slug: dwa-policy
order: 1445
description: Let players choose the map while keeping hostile radar off for everyone.
product: dochi-world-atlas
category: Shared places and server settings
section: server
status: Guide
version: 0.1.4
audience: Creators and operators
---

## Identify the active settings

Press **O** or open Dochi's World Atlas in the mod list (Mod Menu on Fabric). The title screen and players without edit permission use **Personal settings**. Operators level 2+ can open **General → Server settings** in a world. DRM also offers **Mods Config → Dochi's World Atlas**.

Apply pending changes before switching. On dedicated and LAN servers check **Global features** as an operator or **Server policy** as a player. Private single-player favors personal settings.

| Policy | Effect |
| --- | --- |
| Player choice | Use personal settings when enabled, otherwise server defaults. |
| Force on | Locks the feature on. The player still opens the world map with M. |
| Force off | Locks it off. An open world map closes immediately. |

## Example for a survival server

1. **Global features → Minimap / World map → Player choice**.
2. **Hostile radar → Force off** · **Non-hostile radar → Player choice** · **Nearby players → Force off**.
3. **Apply**. Clients receive the change immediately. The policy leaves personal files intact. Releasing the lock restores the player's choices. This affects DWA only. External map mods have their own controls.

## Other controls

- **Terrain mapping** · **Personal pings** · **Quest markers**. Disabling both maps stops terrain collection and radar. Quest tracking can remain independent of manual pings.
- [DRM](#dochi-world-atlas/dwa-drm-quests) — `questOffers` / `questActive` / `questReports` / `questTrackedOnly` / `questWorld` / `questMini` / `questDetails`. Locking details off hides progress, rewards and actions.
- New profiles allow player choice. Older profiles migrate disabled features to Force off. Re-select and apply a policy to replace old per-map or provider restrictions.

## Profile reference

Compare these fields in the active profile’s `globalFeatures` after applying the survival example. Keep the other settings and the rest of the profile intact.

```json
{
  "globalFeatures": {
    "minimap": "PLAYER_CHOICE",
    "worldMap": "PLAYER_CHOICE",
    "playerRadar": "FORCE_OFF",
    "monsterRadar": "FORCE_OFF",
    "animalRadar": "PLAYER_CHOICE"
  }
}
```

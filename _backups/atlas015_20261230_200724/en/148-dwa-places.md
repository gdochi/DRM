---
title: Publish shared places
slug: dwa-places
order: 1440
description: Create a market marker that survives chunk unloading and check what players see.
product: dochi-world-atlas
category: Shared places and server settings
section: server
status: Guide
version: 0.1.4
audience: Creators and operators
---

## Create Market as an operator

Shared places stay at fixed X/Z coordinates on both built-in maps. Use one for the market building and a [live NPC icon](#dochi-world-atlas/dwa-npc-icons) for the wandering merchant.

1. Enter the intended dimension with operator level 2 or higher. Press `[` or choose **M → Places → Edit**. Look for **Save map** at the top.
2. Zoom in and right-click an empty spot. Enter **Market** in **Place name** and pick the shop under **Place icon**. Check the X/Z readout.

![The new shop is at X −8, Z 3. Unsaved changes means other players have not received it yet.](assets/media/guides/dwa-013/shared-place-editor.mp4 "The new shop is at X −8, Z 3. Unsaved changes means other players have not received it yet.")

## Publish and verify

**Save map** → **Map saved to the server for this dimension.** Close and reopen **M → Places** in the same dimension. Select Market and use **Ping here** for private directions. Verify from the [normal map](#dochi-world-atlas/dwa-maps).

- Select an existing place to rename, change its icon or **Delete**. Save again. Closing with unsaved edits offers to discard them.
- Only the current dimension is saved. Names must contain 1–64 characters and cannot be blank. Each dimension holds up to 128 places. The shared 64 KiB profile limit may apply sooner.

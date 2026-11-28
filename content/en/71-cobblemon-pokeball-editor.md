---
title: Design a custom Poké Ball
slug: cobblemon-pokeball-editor
order: 572
description: Edit thrown and inventory textures, save a design and register it as a separate item.
product: drm-cobblemon-editor
section: operations
category: Poké Ball Editor
status: Guide
version: Fabric / NeoForge 0.3.2
tags:
  - cobblemon
  - pokeball
---

## Create a design draft

1. Open **Poké Ball Editor** from `/dce` and select a **Base ball**. Open a built-in design under **Templates** or choose **Create New**.
2. Set the thrown texture and inventory icon separately. Choose textures from a resource pack or use the editor's colors and paint tools. Compare the thrown model and item icon in the preview.
3. Use **Save As** to store the design on the server. Reopen it from **Templates → Load**. To change the selected base ball's appearance, use the editor's apply action with that ball selected.

![The Poké Ball Editor shows the thrown model, inventory icon and design list.](assets/media/guides/four-mods-20261129/dce-pokeball-editor.png "DCE 0.3.2 / NeoForge 1.21.1, English UI. Compare the separate texture previews before registering.")

## Register a separate ball item

1. In **Registered items**, set a new ID such as `dochi_cobblemon_editor:harbor_ball`. **Register current design** saves the appearance and base ball and queues the item for registration.
2. For single-player, fully restart Minecraft. On a dedicated server, check registration after restarting the server and reconnecting from restarted clients. Open the new ball in **Registered items**, then check its inventory icon and thrown appearance in game. Before restarting a dedicated server, distribute its `config/dochi_cobblemon_editor/pokeball_items.json` registry definitions to the same path on each client.
3. In **Crafting Recipe**, you can enable a custom shaped or shapeless recipe, set ingredients and output count, then apply it to the world.

[Installation and operator tools](#drm-cobblemon-editor/cobblemon-editor-setup)

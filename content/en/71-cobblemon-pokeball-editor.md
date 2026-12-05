---
title: Save Poké Ball design templates
slug: cobblemon-pokeball-editor
order: 572
description: Edit a Poké Ball’s thrown model and inventory icon and save the design as a template.
product: drm-cobblemon-editor
section: operations
category: Poké Ball Editor
status: Guide
version: Fabric / NeoForge 0.3.3
tags:
  - cobblemon
  - pokeball
---

## Create and reopen a design

1. Open **Poké Ball Editor** from `/dce`. Under **Templates**, select a base ball, one of the eight built-in presets or a saved design and choose **Open template**.
2. Edit the thrown model’s surface with the brush, eraser and eyedropper. Right-drag to orbit and scroll to zoom. Use **Open Lid** to inspect areas hidden when the lid is closed.
3. Use **Thrown ball texture** and **Inventory and slot texture** to choose separate PNG textures from a resource pack. Enter a resource ID such as `namespace:textures/file.png` and check the 3D model and **Inventory preview** separately. Anyone opening a design that references a resource pack needs the same pack to see its textures.
4. Choose **Save As** to name a new design. Reopen it from **Load** or **Templates** and use **Save** to update the file. If another editor saved changes first, reload the file or use **Save As** to create a copy.

![Dochi Ball with its lid open and its inventory icon visible.](assets/media/guides/dce-033/cobbleball-editor.png "DCE 0.3.3 / NeoForge 1.21.1, English UI. The inventory icon is on the left and the thrown model is in the center.")

![Open the Dochi Ball preset, rotate the model and save a new template.](assets/media/guides/dce-033/cobbleball-template-workflow.mp4 "DCE 0.3.3 / NeoForge 1.21.1 in-game footage. Choose Dochi Ball in Templates, inspect it with the lid open and save with Save As.")

## Server files and in-game behavior

The server saves template JSON files in `config/dochi_rpg_maker/cobblemon/pokeball_designs/designs/`. Saving and deleting require editor permission. **Templates** lets you delete saved files only.

Both 0.3.3 loaders support saving, loading and previewing templates. Saving a template does not register an item, change a recipe or replace the inventory or thrown appearance of a base Cobblemon ball. If your world already uses registered custom balls, keep `config/dochi_cobblemon_editor/pokeball_items.json` when updating.

[Installation and operator tools](#drm-cobblemon-editor/cobblemon-editor-setup)

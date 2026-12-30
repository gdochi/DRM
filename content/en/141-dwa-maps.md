---
title: Read the world map and caves
slug: dwa-maps
order: 1405
description: Find a place, measure distance and tell unexplored land from a cave layer.
product: dochi-world-atlas
category: Exploration
section: explore
status: Guide
version: 0.1.5
audience: Players and creators
---

## Find the market

1. Open **M** and drag the map. Scroll to zoom. The scale at bottom left uses 1 m per block.
2. **Places → Market** centers the shared shop. Click a marker, its label or a visible creature to inspect it. Choose **Ping here** to navigate to that spot.
3. **My position** returns to you. **Fit map** gives an overview. At the widest zoom, the long side covers up to 32,768 blocks. Drag to see farther.

![Zoom in from 32 m to 8 m on the scale. Market is west of the bridge in this example world.](assets/media/guides/dwa-013/world-map-and-places.mp4 "Zoom in from 32 m to 8 m on the scale. Market is west of the bridge in this example world.")

Use `=` and `-` to zoom the minimap. Your zoom level is saved.

## When terrain changes

| View | What to expect |
| --- | --- |
| Surface | Loaded chunks fill in from the center. Tree shade, slopes and water depth affect color. Allow time after teleporting. |
| Cave | The minimap zooms to passages at your height. Blue is water, orange is lava. Returning outside restores the surface without overwriting it. |
| Nether | The world map shows a grid under a ceiling. Use the minimap for your current level. |

**O → General → Show explored terrain** controls automatic terrain. With it off, expect a grid. Hiding the HUD or opening another screen hides the minimap. A short render distance increases its zoom.

[Create Market on your server](#dochi-world-atlas/dwa-places) · [Terrain cache](#dochi-world-atlas/dwa-files)

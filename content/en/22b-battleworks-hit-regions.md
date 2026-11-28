---
title: Hit regions and breakable parts
slug: battleworks-hit-regions
order: 229
description: Define incoming hit regions, play part reactions and change the model when a part breaks.
product: mob-editor
section: combat
category: BattleWorks
status: Guide
version: 0.1.9
tags:
  - battleworks
  - hitboxes
---

## Define one hit region

1. In Mob Editor, choose **Combat Rules → Hit Regions → Hit Detection Type → Advanced**. Use **Add** to create a region such as the head and give it a unique **Region ID**.
2. **Center X/Y/Z** are offsets in blocks from the mob's feet. **Width/Height/Depth** size the box. The box rotates with the body. Check the coordinates when you copy a region to a differently sized model.
3. Set **Hit Animation Clip** for a part hit. Set **Damage to Break** and **Break Animation Clip** for a break after accumulated damage. A zero threshold leaves the hit reaction active and disables breaking.
4. Choose a whole **Replacement Model**, or set **Model Bone** to the root bone to hide. The change takes effect after **Animation Duration**. For a DRM GeckoLib NPC whose replacement uses a different clip file, set **Replacement Animation File** as well.
5. To run a pattern on a hit, pick the region in the **Hit Region** passive trigger. The pattern still uses its target conditions, cooldown and queue.

## Test with Tendril Host

Run `/dbw mob summon dochi_battleworks:tendril_host` for a built-in example. Aim at the mob's own left arm and head in turn and compare the appearance after each break. The built-in example preserves both changes in either order.

Melee uses the server-side look direction. Projectiles use their collision trajectory. With compatible TaCZ on Forge 1.20.1 or Fabric/NeoForge 1.21.1, bullets can hit regions too. Area damage or a hit without a usable trajectory uses ordinary damage.

The mob stores its broken parts and replacement model across a server restart. Reapply the combat file to reset its region state and appearance. **Disabled** retains your definitions and returns to ordinary damage checks. See [attack hitboxes](#mob-editor/battleworks-hitboxes) for the outgoing attack volume.

![Tendril Host changes its head model after a part breaks.](assets/media/guides/four-mods-20261129/battleworks-tendril-break.mp4 "NeoForge 1.21.1 with TaCZ. Real gameplay showing a part hit and the change in appearance.")

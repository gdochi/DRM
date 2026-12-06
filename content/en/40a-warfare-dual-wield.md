---
title: Set up NPC dual wield
slug: warfare-dual-wield
order: 366
description: Equip two TaCZ pistols and verify firing and independent reloads.
product: dochi-warfare
category: Gun Integrations
section: integrations
status: Published
version: 0.3.4
---

In DW 0.3.4, **Double-Handed** lets NPCs operate supported TaCZ pistols in both hands. It is available on Forge 1.20.1, NeoForge 1.21.1, and Fabric 1.21.1. Prepare a DNPC or CustomNPCs NPC and follow the [loader-specific setup](#dochi-warfare/warfare-setup).

## 1. Equip the right and left hands

1. Open the NPC with **DW Npc Core** and enable **Gun → Double-Handed**. Leave **Shared Set** off to configure the hands individually.
2. Under **R-Hand → Current**, open **Search Gun** with the magnifying glass and pick a TaCZ pistol. Repeat under **L-Hand → Current**. **TaCZ Catalog** shows installed guns and **Player Inv** shows your inventory. Search by name or gun ID, click the icon, then click **Select**.
3. Verify both weapons in the NPC preview and click **Save** in the toolbar.

![The dual-wield toggle and NPC preview in the Gun panel](assets/media/guides/dw-034-dual-wield/gun-controls.png "Forge 1.20.1 / early DW 0.3.4 build. In Gun, check that Double-Handed is on.")

![Selecting the Glock 17 from the player inventory for the left hand](assets/media/guides/dw-034-dual-wield/search-gun.mp4 "Forge 1.20.1 / early DW 0.3.4 build. In the current editor, open the picker through Search Gun on L-Hand.")

![Glock 17 highlighted in Player Inv with Select available](assets/media/guides/dw-034-dual-wield/offhand-inventory.png "After choosing Player Inv and searching by name, select the gun icon and confirm with Select.")

## 2. Configure hands and paired presets

- **Current** — Edit the current weapon and damage for the selected hand.
- **Assigned** — Use one preset. Choose the entry and click Assign This Preset.
- **Random at Spawn** — Draw one eligible entry at spawn. Each displayed percentage is relative to the total eligible weight.
- **Shared Set** — Save and apply a right/left pair as one preset. Damage can still be set per hand.

![Three Random at Spawn entries and their percentages on L-Hand](assets/media/guides/dw-034-dual-wield/left-hand-random.png "NeoForge 1.21.1 / DW 0.3.4. Weights 2, 1, and 1 give 50%, 25%, and 25%. Checkboxes mark entries for bulk removal. Click the row to edit it.")

With MS-Mobius Gunspack installed, select a supported **Mobius Scorpion Twins** pair once in the picker to equip both hands. The listing name depends on the gun pack language.

![The NPC preview shows both hands equipped after a paired weapon is selected](assets/media/guides/dw-034-dual-wield/twins-preview.png "NeoForge 1.21.1 / DW 0.3.3 capture. Check both hands in the preview after picking the paired entry.")

## 3. Watch firing and the left-hand reload

Set the stance to **Ranged** in **Senses** and choose a test mob in **Targets**. Enable **Reload / Supply Ammo** in **Ammo**, save, then place the test target within range and line of sight.

![The NPC fires from the front, advances, reloads the left hand, and resumes firing](assets/media/guides/dw-034-dual-wield/dual-fire.mp4 "Forge 1.20.1 / DW 0.3.4 / CustomNPCs. Around three seconds in, watch the left-hand reload while the right hand keeps firing.")

![Front view of the NPC aiming both pistols](assets/media/guides/dw-034-dual-wield/both-hands-aim.png "Aiming. The NPC’s right hand is on the left side of the image.")

![The NPC keeps the right pistol pointed forward while lowering the left pistol](assets/media/guides/dw-034-dual-wield/left-hand-reload.png "Left-hand reload. The right hand can continue firing while it has rounds and meets the firing conditions.")

Each hand tracks loaded rounds and reload timing separately. Enable **Independent Reload Setup** on the left to give that hand its own reload policy. With it off, the left hand uses the right-hand policy. **Combined RPM** sets a shared target rate for both hands. A value of 0 follows the selected Fire Rate policy.

## If only one hand fires

- Check **Double-Handed**, supported TaCZ pistols in both slots, and **Save**. PointBlank and SuperbWarfare guns use the regular gun integrations.
- With **Shared Set** on, check that both slots are filled in the selected set. **Random at Spawn** needs an eligible entry.
- Check visibility, targeting, and spare ammo. The two hands can start and finish their reloads at different times.

[Ammo and reload settings](#dochi-warfare/warfare-reload-ammo) · [Gun integrations](#dochi-warfare/warfare-gun-integrations)

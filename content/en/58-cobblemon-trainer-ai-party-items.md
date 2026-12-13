---
title: Trainer AI, parties, and items
slug: cobblemon-trainer-ai-party-items
order: 580
description: AI engines, random parties, and the distinction between general inventory and round battle items.
product: drm-cobblemon-editor
category: Getting Started
section: trainer
status: Stable
version: Fabric / NeoForge 0.3.4
audience: Creators / Operators
---

## Find AI, party generation and items

Strategy AI in 0.3.1–0.3.2 compares weather-changing moves, switches and abilities after Mega Evolution. In doubles it weighs Earthquake friendly fire and the chance of a successful Protect. Test with the same teams and check weather, abilities, remaining HP and ally positions.

Select a round in **Battle Config → Rounds**, then click the value beside **AI skill**; it says Advanced in this example. Author its party and battle bag for the same round. Screens use **0.2.9 / NeoForge 1.21.1, English UI**.

![Rounds showing the selected round and AI skill.](assets/media/guides/cobble-029-neo1211/cobble-rounds.png "A Pokémon’s held item and a potion used by its trainer are separate settings.")

## Choosing the AI engine

| Engine | Use |
| --- | --- |
| `DRM Strategy` | DRM tuning, strategy plans, Trainer Items, and trainer gimmick decisions. |
| `RCT` | Optional RCT provider. Requires a compatible RCT API installation. |
| `Cobblemon Strong` | Cobblemon's built-in strong AI. |

DRM Strategy works without RCT. RCT absence or call errors are handled at the addon boundary; they do not make RCT a required dependency. DRM's round item bag and gimmick plan apply to DRM Strategy.

Start with a preset, then change one AI value or strategy at a time and compare using the same party and battle rules. Move selection, switching, and item timing also depend on the current battle state.

## AI Knowledge by round

Select a round, then open **Battle Strategy → AI → AI Knowledge**. Existing trainers keep **Default**.

- **Realistic** predicts moves from the opponent’s types and previously used moves. It considers abilities and held items only after they are revealed.
- **Default** predicts moves from types and considers recent moves when **Damage precision** is 25 or higher. It knows abilities and held items from the start.
- **Omniscient** knows every opposing move, ability and held item from the start.

The former **Battle Knowledge** value is now **Damage precision**. It controls how accurately the AI estimates damage.

## Review an AI switch

Run `/dce debug on` before a DRM trainer battle. Finish the battle and open `/dce debug`. Regular players must wait until the battle ends. Each completed battle saves a JSON file under `dce/debug/` on the client. Stop recording with `/dce debug off`.

![Select a replacement on turn 3 and open Scores. Incoming damage estimates use remaining HP. Outgoing estimates use maximum HP.](assets/media/guides/dec-20261213/review.mp4 "Screenshot sequence · DCE 0.3.4 / Fabric 1.21.1 · EN. Select a replacement on turn 3 and open Scores. Incoming damage estimates use remaining HP. Outgoing estimates use maximum HP.")

![Tatsugiri and Hydrapple tie at 10155, so Margin is 0.0. Blue marks the inspected candidate. Read Final action for the actual choice.](assets/media/guides/dec-20261213/review-2.png "DCE 0.3.4 / Fabric 1.21.1 · EN. Tatsugiri and Hydrapple tie at 10155, so Margin is 0.0. Blue marks the inspected candidate. Read Final action for the actual choice.")

## Random Party

![Random party Basics, Generate and Apply.](assets/media/guides/cobble-029-neo1211/cobble-party-generator.png "Open Pokemon Party → Generate Party. Set size, levels and filters, Generate a preview, then Apply it to the current party.")

Configure party size, level, generations, types, evolution stage, legendary/mythical eligibility, duplicate species, Shiny chance, IV/EV settings, and automatic nature/ability/move choices. Candidates come from the installed Cobblemon registry. Relax filters if there are too few candidates.

A fixed seed is reproducible within the same mod/datapack/registry setup. Changing available species can change the result.

## Trainer Items

![Battle item catalog, per-battle inventory and AI policy.](assets/media/guides/cobble-029-neo1211/cobble-battle-items.png "Open Pokemon Party → Battle Item Inventory. Disabled saves the bag but prevents AI use; add items, choose a policy and Apply.")

The round's virtual battle bag holds up to 16 item types, each with quantity 1–99. It is recreated for each battle and uses DRM Strategy; it does not remove items from the NPC's physical inventory.

Use recovery, status cure, revival, PP recovery, or stat-boost items. Item-use frequency, healing HP threshold, early boost turns, and permitted recovery categories control when the AI considers them. Supplying an item does not guarantee use on the first turn.

## Trainer gimmicks

Configure the round's Mega, Dynamax, Z-Move, Tera, or Omni equipment and policy. Put the appropriate key item in General Inventory and prepare Pokémon held items, Tera type, Dynamax level, or Gigantamax factor where required. These integrations need a compatible Mega Showdown installation.

Equipment and battle-rule permissions are separate. A forbidden gimmick stays forbidden even when its key item is present. See [Battle Rules](#drm-cobblemon-editor/cobblemon-battle-rules).

## Adding custom items to General Inventory

![Trainer General Inventory with All items and Player inv.](assets/media/guides/cobble-029-neo1211/cobble-general-items.png "General Item Inventory supplies possession requirements such as gimmick keys. Choose from All items or Player inv, Add selected, then Apply.")

Open `General > General Item Inv` for the inventory shared by the whole Trainer.

1. Search `Items` for a registered default stack, or select a real player stack from `My Inventory`.
2. Choose `Add selected`. `My Inventory` copies the stack without consuming the player's item.
3. Set `Quantity` to 1–99 and save the trainer. The inventory holds up to 64 entries.
4. Stacks with the same item ID but different names, enchantments, or custom components can remain separate entries.

Quantity edits preserve NBT and components. For an entry with stored data, choose another item from the list instead of editing its Item ID. Invalid or oversized data is rejected rather than silently replaced with a plain item.

This inventory checks gimmick-key possession without consuming the keys. It is separate from `Trainer Items`, the round AI's healing/battle bag.

JSON reference: the Trainer schema remains `23`. General entries store `componentsSnbt` and still read older `components` data. Do not change `schemaVersion` by hand to enable the feature.

## 0.2.7 strategy and move selection

DRM Strategy evaluates actual stat stages and the current field for setup, screens, Trick Room, switching, gimmicks and team synergy. Fixes cover post-setup switching, repeated boosting and empty doubles-slot reservations. RCT remains a separate optional AI provider.

Move search includes every registered move, sorting normal, event and past learnset moves first. Selection does not establish species learnability or guarantee arbitrary provider behavior. Check gimmick permissions, policies, key items and compatible providers.

Published changes: [0.2.8 Change Log](#drm-cobblemon-editor/changelog-0-2-8).

---
title: Conditions, After Actions, and Pokemon Itself
slug: cobblemon-conditions-rewards-pokemon
order: 522
description: Understand round conditions, result-based After Actions, retry behavior, and Pokemon Itself.
product: drm-cobblemon-editor
category: Cobblemon Editor
section: trainer
status: Draft
version: Fabric / NeoForge 0.3.3
audience: Creators building conditional battles and Pokémon NPCs
tags:
  - conditions
  - rewards
  - pokemon-itself
---

## Select the round before conditions or rewards

In **Battle Config → Conditions**, check the round number above the list, then use **Add**. **All (AND)** requires every condition in the group.

![Round 1 Conditions and All AND.](assets/media/guides/cobble-029-neo1211/cobble-conditions.png "Cobblemon Editor 0.2.9 / NeoForge 1.21.1, English UI. Check Editing again after switching rounds.")

![After Actions with Action mode and Run policy.](assets/media/guides/cobble-029-neo1211/cobble-after-actions.png "Action mode controls execution order; Run policy controls repetition. For rewards after conversation, change the default All to Sequential and place rewards after the dialogue.")

## Sequential dialogue and rewards

Set Trainer Editor Action Mode to Sequential to wait for dialogue completion before subsequent rewards. Each round permits one dialogue. Cancellation or disconnect stops later grants; after reconnecting or restarting, interact with the NPC again to continue remaining actions. See the [setup steps](#drm-cobblemon-editor/cobblemon-trainer-editor).

## When conditions run

A round supports up to 32 conditions. An empty group passes. `AND` requires every condition, while `OR` requires at least one.

The server evaluates conditions while acquiring an automatic target and again immediately before the real battle starts. Items or tags changed during presentation playback can therefore cancel startup.

## Exact condition behavior

| Type | Key | Value | Operations |
| --- | --- | --- | --- |
| `tag` | Scoreboard tag | Unused | `has`, `not` |
| `item` | Item ID | Quantity | `has`, `not`, `>=`, `<=`, `==`, `!=`, `>`, `<`; counts matching items across inventory |
| `stored` | storeddata key | Comparison value | Numeric comparison if both values parse as numbers, otherwise string `==` or `!=` |
| `advancement` | Advancement ID | Unused | `has`, `not` based on completion |
| `cobblemon_party` | Species | Quantity | Counts the species in the active party; `cobblemon:` may be omitted |

Item `has` means at least one and `not` means zero. Item NBT is not part of this trainer condition count.

:::note Stored values
`stored` targets the CustomNPCs scripting-oriented storeddata runtime used by DRM dialogue support. It is not an arbitrary JSON-path reader.
:::

## After Action selection order

A round supports up to 32 After Actions. Each action can run on `win`, `loss`, `flee`, or `battle_end`; actions sharing a matching result can run together.

1. Check Grant Policy against player progress.
2. Roll each reward's Chance independently.
3. `All` runs every eligible reward; `One random` chooses one eligible reward.
4. If at least one reward succeeds, record the round as rewarded when the policy needs that state.

| Policy | Behavior |
| --- | --- |
| `Every clear` | Attempts matching actions after every battle result |
| `First clear only` | Only while the NPC clear count is zero |
| `Once per round` | One successful grant record per round |

Chance ranges from 0.0 to 1.0. In `One random`, only entries that passed Chance participate in selection.

## After Action execution

| Type | Operations | Server behavior |
| --- | --- | --- |
| `item` | `give`, `take` | Quantity 1–6400. `take` is transactional and removes nothing unless the full amount exists. Overflow from `give` drops at the player. |
| `tag` | `add`, `remove` | Changes scoreboard tags. |
| `stored` | `set`, `add`, `subtract`, `remove` | Sets a string, performs numeric changes, or deletes the stored key. |
| `command` | `run` | Runs silently at server permission level 4; leading slashes are stripped. |
| `advancement` | `grant`, `revoke` | Changes only the named advancement. |
| `currency` | `add`, `take`, `set` | Changes the selected DRM or CobbleDollars balance. Invalid or negative amounts fail; zero is allowed for `set`. CobbleDollars requires its optional provider. |
| `cobblemon_give` | `give` | Creates the selected species at level 1–100 and adds it to the active party. |
| `ftb_complete_quest` / `ftb_complete_task` | `complete` | Completes the selected FTB Quest or Task when FTB Quests is installed. |
| `npc_hide` / `npc_despawn` | — | Hides or removes the NPC after ordinary actions succeed. |

Commands support `{player}`, `{uuid}`, `{npc}`, and `{battle}` replacements. Test every command on a staging server because it executes with elevated server authority.

## Practical condition rows

| Goal | Type | Operation | Key | Value |
| --- | --- | --- | --- | --- |
| Require a badge tag | `tag` | `has` | `badge_boulder` | Blank |
| Require 16 emeralds | `item` | `>=` | `minecraft:emerald` | `16` |
| Require one Pikachu in party | `cobblemon_party` | `>=` | `cobblemon:pikachu` | `1` |
| Require an unfinished advancement | `advancement` | `not` | Advancement ID | Blank |

Groups are flat. To represent `(A AND B) OR C`, precompute a tag or stored value instead of expecting nested groups.

## Pokemon Itself behavior

Pokemon Itself uses one complete Pokémon per round instead of a trainer party. It supports the same round conditions and result-based After Actions; trainer-only AI, inventory, and gimmick controls are disabled.

- Runtime is a single-opponent Cobblemon PVE battle.
- Default presentation is `presets/vs_pokemon.json`.
- Species, form, aspects, shiny state, level, nature, ability, moves, ball, and held item define the opponent.
- Appearance Scale is 0.05–12.0; Pose defaults to `AUTO`; blank Animation uses the automatic state.
- `Shiny` is Pokémon data, while `Shining` is a separate NPC-render highlight.

Applying Pokemon Itself also derives the CustomNPCs Pokémon appearance from species plus form/aspects. Keep final appearance changes in the Pokemon Itself document so a later reapply does not unexpectedly restore older values.

## Recommended build sequence

1. Change only Species and Level on the default and verify battle creation.
2. Add Form and Aspects, then compare the world model and battle model.
3. Lock Nature, Ability, Moves, and Held Item.
4. Tune Scale, Pose, Animation, and Shining.
5. Assign a custom presentation and save. An NPC tracking that source path normally needs no reapply.

## Currency After Actions

For `currency`, choose DRM currency or CobbleDollars and an operation: `add`, `take`, or `set`. `set` replaces the balance and can set it to zero. Invalid/negative amounts and unavailable providers fail. CobbleDollars is optional and its rewards cannot run without the provider.

## Custom item rewards and forfeits

Open After Actions → Item → Find, then choose Items or My Inventory. Copying preserves names, lore, enchantments, damage, and custom data without consuming the original stack. Award quantity comes from the action. Clear saved item data removes components while retaining the item ID and quantity.

Component-aware removal matches both ID and components and does not partially consume an insufficient total. The optional JSON field is itemComponentsSnbt. A confirmed trainer defeat after player forfeit is flee; an ordinary defeat remains loss. Configure their reward triggers separately.

## Post-battle DRM dialogue

Choose **Open dialogue after battle** in After Actions and browse for a dialogue set. Configure result conditions, probability and repetition as with other actions. DNPC trainers support this path after battle locks and return handling finish. The dialogue does not need `go_battle`. Unexecuted actions use the existing pending-action storage and retry workflow.

## Advance a DRM quest after a battle

In **Battle Config → After Actions**, choose the battle result that should trigger the action, such as a win. Add **Complete DRM Quest** or **Complete DRM Objective**. Use 🔍 to choose a quest saved on the server. For an objective action, also select its objective. Save, battle the trainer, and check progress in the DRM quest journal. These actions use the server’s DRM quest system.

---
title: Cobblephone contacts and calls
slug: cobblemon-phone
order: 555
description: Exchange numbers, place calls and configure trainer or world-wide phone policies.
product: drm-cobblemon-editor
section: trainer
category: Cobblephone
status: Guide
version: Fabric / NeoForge 0.3.3
tags:
  - cobblemon
  - cobblephone
---

## Craft a Cobblephone

Use the following pattern in a crafting table. I is an iron nugget, C is a copper ingot, G is a glass pane and R is redstone dust.

```text
ICI
GRG
ICI
```

Combine any Cobblephone with one of these dyes to change its appearance. Contacts and call history belong to the player and carry over if you switch or lose phones.

| Appearance | Dye |
| --- | --- |
| Dochi | Brown |
| Pikachu | Yellow |
| Eevee | Orange |
| Gengar | Purple |
| Snorlax | Cyan |
| Charmander | Red |
| Squirtle | Light Blue |
| Bulbasaur | Lime |
| Ditto | Magenta |
| Jigglypuff | Pink |
| Piplup | Blue |

## Exchange numbers as a player

1. Hold a Cobblephone in your main hand and right-click. The base item ID is `dochi_cobblemon_editor:cobblephone`. You can also use `/cobblephone` while carrying one.
2. Talk to a configured NPC and choose the number exchange. With Radical Cobblemon Trainers or a built-in Cobblemon trainer, crouch and right-click with your phone. World policy can register immediately or require a choice or a victory.
3. Open Contacts and select a trainer to call. When an incoming call appears, open the phone to accept or decline. After 20 seconds it goes to missed calls. For a rematch, check the contact's information and visit the actual trainer.

Search contacts or mark them as favorites. Select a missed call in the history to call back. In **Settings**, you can toggle **Silent mode** and **Casual calls**. A contact shows the trainer’s Pokémon when the trainer allows that information to be shared.

![Open the contacts screen while carrying a Cobblephone.](assets/media/guides/four-mods-20261129/dce-cobblephone.mp4 "DCE 0.3.2 / NeoForge 1.21.1, English UI. The player’s phone before a contact has been added.")

## Configure calls and policies

- In **Cobblephone Editor**, set the starting dialogue, trainer lines and replies. Link each reply to another node or end the call. After saving, assign the file to ordinary, rematch or story calls on the trainer's phone contact, then apply.
- When configuring an NPC, enable its contact in **Cobblephone settings** and set its name, meeting location and introduction. The server saves call dialogue JSON in `config/dochi_rpg_maker/cobble_npc/phone/`.
- Use the number exchange dialogue action `cobble_npc:phone_register` on an acceptance choice. That choice registers the number directly. Once the player has added the contact, use the dialogue action `cobble_npc:phone_call` to queue a story call.
- In a world, open **Mods Config → Cobblephone → Trainer Phone Settings** to search RCT and Cobblemon trainers and set exchange modes, first-call rules and delays, intervals and hours. Individual Cobblemon trainers can override their class defaults.
- Turning off world-wide incoming calls cancels pending and ringing calls from the external trainers. Saved contacts can still be called. Players must also opt in to ordinary calls.

In the same **Cobblephone** tab, administrators can apply the item’s theme, the DRM UI or a custom resource-pack skin to the world. RCT contacts follow the trainer ID. Built-in Cobblemon trainer contacts and records are saved per NPC. Set the start and end of the incoming call window to the same time to allow calls all day.

Phone items use `dochi_cobblemon_editor`. Existing `cobble_npc` profile and dialogue action identifiers retain their roles. [Install and open DCE](#drm-cobblemon-editor/cobblemon-editor-setup)

![Trainer Phone Settings with first-call rules and hours for one trainer.](assets/media/guides/four-mods-20261129/dce-trainer-phone-settings.png "DCE 0.3.2 / Fabric 1.21.1, English UI. Select a trainer and set the delay range and time window in Incoming Calls.")

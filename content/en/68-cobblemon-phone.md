---
title: Cobblephone contacts and calls
slug: cobblemon-phone
order: 555
description: Exchange numbers, place calls and configure trainer or world-wide phone policies.
product: drm-cobblemon-editor
section: trainer
category: Cobblephone
status: Guide
version: Fabric / NeoForge 0.3.2
tags:
  - cobblemon
  - cobblephone
---

## Exchange numbers as a player

1. Hold a Cobblephone in your main hand and right-click. The base item ID is `dochi_cobblemon_editor:cobblephone`. You can also use `/cobblephone` while carrying one.
2. Talk to a configured NPC and choose the number exchange. With Radical Cobblemon Trainers or a built-in Cobblemon trainer, crouch and right-click with your phone. World policy can register immediately or require a choice or a victory.
3. Open Contacts and select a trainer to call. When an incoming call appears, open the phone to accept or decline. After 20 seconds it goes to missed calls. For a rematch, check the contact's information and visit the actual trainer.

![Open the contacts screen while carrying a Cobblephone.](assets/media/guides/four-mods-20261129/dce-cobblephone.mp4 "DCE 0.3.2 / NeoForge 1.21.1, English UI. The player’s phone before a contact has been added.")

## Configure calls and policies

- In **Cobblephone Editor**, set the starting dialogue, trainer lines and replies. Link each reply to another node or end the call. After saving, assign the file to ordinary, rematch or story calls on the trainer's phone contact, then apply.
- Use the number exchange dialogue action `cobble_npc:phone_register` on an acceptance choice. That choice registers the number directly. Schedule a story call after the player has added the contact.
- In a world, open **Mods Config → Cobblephone → Trainer Contact Management** to search RCT and Cobblemon trainers and set exchange modes, first-call rules and delays, intervals and hours. Individual Cobblemon trainers can override their class defaults.
- Turning off world-wide incoming calls cancels pending and ringing calls from the external trainers. Saved contacts can still be called. Players must also opt in to ordinary calls.

Phone items use `dochi_cobblemon_editor`. Existing `cobble_npc` profile and dialogue action identifiers retain their roles. [Install and open DCE](#drm-cobblemon-editor/cobblemon-editor-setup)

![Trainer Phone Settings with first-call rules and hours for one trainer.](assets/media/guides/four-mods-20261129/dce-trainer-phone-settings.png "DCE 0.3.2 / Fabric 1.21.1, English UI. Select a trainer and set the delay range and time window in Incoming Calls.")

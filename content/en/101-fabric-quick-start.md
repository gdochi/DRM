---
title: Getting Started
slug: quick-start
order: 1
description: Get the DRM tool and give an NPC its first conversation.
product: core-fabric
category: Getting Started
section: getting-started
status: Stable
version: 0.3.4
audience: First-time users
tags:
  - quick-start
  - setup
---

## Give an NPC a conversation

DRM lets you make NPC conversations, shops and quests. Start with one NPC and a short greeting.

1. In Creative mode, get **Dochi RPG Maker Core**, or enter `/give @s dochi_rpg_maker:dialogue_editor`.
2. Hold the Core and **right-click air**.
3. Select **Dialogue Editor**, then choose **Use Default** on the right.
4. Select a general dialogue node and change its dialogue and choice text.
5. Use **Save As** to save your own conversation.
6. Right-click a DNPC or CustomNPCs NPC with the Core and apply the saved conversation.
7. Empty both hands and right-click the NPC to talk.

Need an NPC first? Follow [Create an NPC](#dochi-npc-core/npc-core-setup). Use DNPC on Minecraft 26.3.

![DRM's editor selector with Dialogue Editor selected and Use Default on the right.](assets/media/guides/drm-031-neo1211/editor-selector.png "DRM 0.3.1 on NeoForge 1.21.1, in English. Write conversations in Dialogue Editor and shop products in NPC Shop.")

For your first nodes and choices, follow [the illustrated conversation guide](#core-fabric/dialogue-system). It walks through the NPC line, reply link, Save As and checking the conversation on an NPC.

The editor selector groups registered addon editors under their owning mod. It displays the **Dochi** prefix as **D**, and search still matches the full mod name. In a file picker, click the path bar to navigate folders and search within the current folder. [Banks and term deposits](#core-fabric/bank-editor) · [Destinations and travel fares](#core-fabric/teleporter)

## Choose what you want to make

| Goal | Tool | Guide |
| --- | --- | --- |
| Dialogue and choices | Dialogue Editor | [Conversations](#core-fabric/dialogue-system) |
| An NPC that buys or sells items | NPC Shop | [Shops](#core-fabric/shop-system) |
| A custom dialogue/shop appearance | GUI Maker | [Screen layouts](#core-fabric/gui-system) |
| Money names, icons and balances | Currency Editor | [Currency](#core-fabric/currency-editor) |
| Information that stays on screen | HUD Maker | [HUDs](#core-fabric/hud-maker) |

Quests, travel destinations and popups also open from the editor selector. Installed addons add their own tools.

## When to save and apply

**Save / Save As** keeps your work in a file. **Apply** chooses which NPC uses it. Save a new conversation or shop, then apply it to the NPC.

Use **Save As** to give a bundled example your own name. Use **Save** for later changes to your file.

## Before installing

For 1.21.1, choose Fabric or NeoForge. For 26.3, use its separate files. See [installation](#core-fabric/installation) and [26.3 differences](#core-fabric/minecraft-26-3).

For moving saved work to another server, see [folders](#core-fabric/paths).

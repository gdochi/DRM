---
title: Place a Table and Play
slug: minigames-setup
order: 1300
description: Open a minigame and choose its rules, entry fee and rewards.
product: dochi-minigames
category: Start
section: setup
status: Usage guide
version: 0.1.8
audience: Creators / server operators
---

> Minigames 0.1.8 no longer includes MWENT. Install standalone MWENT for card battles and packs. The older bundled edition is Legacy MWENT. [Legacy MWENT](#dochi-minigames/minigames-mwent) · [MWENT](#mwent/start)

## Play a round first

Place a [minigame table](#dochi-minigames/minigames-tables) and choose a game. DRM is not required.

Creators can open `/minigame editor`, load a preset and **Apply to table**. Players right-click the table to join.

### Try A Round From The Editor

These English screens are from **Minigames 0.1.5 / NeoForge 1.21.1**. Choose an example under **Presets**, then inspect the editor.

![Minigame editor with game types on the left, a Monty Hall preview in the middle, and title, time and fee settings on the right.](assets/media/guides/minigames-015-neo1211/minigames-editor.png "Choose a game on the left and configure its Inspector on the right. The middle is a design preview; Test play opens the playable screen.")

1. Select **Monty Hall** on the left.
2. Set its title and **Time (s)** under **General**. **Entry fee → 0** is free.
3. Choose door rules under **Rules**, items under **Symbols**, and prizes under **Rewards**.
4. Press **Test play** at the top. Pick a closed door; once losing doors are revealed, choose whether to keep your original door or switch.

![Monty Hall's playable Test play screen, showing three closed doors, score and remaining time.](assets/media/guides/minigames-015-neo1211/minigames-test-play.png "Test play uses no entry fee or rewards. After checking gameplay, test entry confirmation and settlement at the actual table separately.")

## Available games

Choose Monty Hall, Slots, Memory, Whack-a-Mob, Timing Challenge, High-Low, Shooting Gallery, Item Roulette, Snake, Toy Russian Roulette, Claw Machine or Mob Chain.

[Game rules](#dochi-minigames/minigames-rules-rewards) · [Item Roulette](#dochi-minigames/minigames-roulette)

## Configure Claw Machine and Mob Chain

In the 0.1.8 editor, choose Claw Machine. Load up to 60 prizes in one layer or 105 in two. If the only two eligible prizes have weights 3 and 1, their loading chances are 75% and 25%. Set payout quantities under Rewards.

![Editor views show claw rules, prizes and materials, then chain rules and heads.](assets/media/guides/dec-20261213/arcade.mp4 "Screenshot sequence · Minigames 0.1.8 / Fabric 26.3 · EN. Editor views show claw rules, prizes and materials, then chain rules and heads.")

![A prize limit of 0 means unlimited. Loading stops if every prize reaches its limit.](assets/media/guides/dec-20261213/arcade-1.png "Minigames 0.1.8 / Fabric 26.3 · EN. A prize limit of 0 means unlimited. Loading stops if every prize reaches its limit.")

![Mob Chain matches head IDs even when two slots use identical artwork. Clearing four at 10 points each on chain two awards 4 × 10 × 2 = 80 points.](assets/media/guides/dec-20261213/arcade-4.png "Minigames 0.1.8 / Fabric 26.3 · EN. Mob Chain matches head IDs even when two slots use identical artwork. Clearing four at 10 points each on chain two awards 4 × 10 × 2 = 80 points.")

In Snake, set the special food interval to 0 to disable it or 3 for every third food. In Timing Challenge, set the perfect zone width to 0 to disable perfect hits.

## Make it your game

1. Load a preset in the editor.
2. Change its title, time limit and rules.
3. Choose an entry fee and rewards. A fee of 0 is free.
4. Use **Save As** to keep your game.
5. Apply it to the table that will use it.

Payment happens when the player presses **Start** in the entry screen. Cancelling that screen is free; closing an already-started score game counts as forfeiting. Default Spin on block roulette starts and charges on the machine click without an entry window, and retains its draw and prize; follow the [roulette guide](#dochi-minigames/minigames-roulette).

## Open it from an NPC or dialogue

With DRM, use **NPC Apply → Minigames** to give an NPC a game.

For dialogue-only access, use a **Go Minigames** choice action instead of applying the game directly. A directly applied game opens before dialogue.

## Choose installation files

| Minecraft | Loader | Java |
| --- | --- | --- |
| 1.20.1 | Forge | 17 |
| 1.21.1 | Fabric / NeoForge | 21 |
| 26.3 | Fabric / NeoForge | 25 |

This guide follows 0.1.8. Earlier 0.1.5 screenshots retain their version captions. Match versions/loaders on server and clients; Fabric also needs Fabric API. DRM money or Cobblemon rewards need their respective mods.

---
title: MWENT introduction and setup
slug: start
order: 1500
description: Install MWENT or find the documentation for Legacy MWENT.
product: mwent
category: Getting started
section: play
status: Guide
version: 0.1.1
audience: Players / server operators
---

## What is MWENT?

**MWENT** is a tactical card game using Minecraft creatures and armies. Deploy cards in fixed front/back-row sockets, combine neighbors, Orders and leader abilities, and manage your remaining hand to win two rounds. Its faction strategies draw inspiration from the standalone online **GWENT: The Witcher Card Game**, with original cards and interactions built around Minecraft battlefields and fixed sockets.

Minigames 0.1.8 no longer includes MWENT. Install standalone MWENT for card battles and packs. The older bundled edition is Legacy MWENT. [Legacy MWENT](#dochi-minigames/minigames-mwent)

![MWENT battle with ten hand cards, front/back rows, scores and the pass control.](assets/media/guides/minigames-015-neo1211/mwent-battle.png "Minigames 0.1.5 / NeoForge 1.21.1, English UI. Scores and round markers are left, your hand is below, and decks, graveyards and Pass round are right. Each side has two rows of nine sockets.")

## Installation

Install matching MWENT builds on the server and client for your Minecraft version and mod loader. MWENT runs on its own.

Stop the server and migrate a copy first. The source tool `tools/migrate_world.py` requires Python 3.12 or later. Set `--game` to the old game root, `--world` to the world folder and `--out` to a new path that does not exist yet. Check tables and decks in an isolated instance before switching.

> On Fabric 1.21.1, using Minigames 0.1.7 alongside MWENT allowed overlapping sessions and an extra entry charge. In the 0.1.8 test the second entry was blocked before payment.

> On Fabric 26.3, the specific combination of MWENT, DRM 0.3.5, DNPC 0.1.7 and Minigames 0.1.8 failed to start on Loader 0.19.3 and started on 0.20.1. This result applies only to that combination.

The Minigames 0.1.5 battle image shows the older bundled edition. [Legacy MWENT card history](#mwent/releases)

## Open a pack in standalone MWENT

The standalone 0.1.1 table ID is `mwent:mwent_table`. There are ten built-in packs. In this Volkar example, reveal all four outer cards, then click the center lock.

![This client recording uses preset cards from seal to results. It does not test server delivery.](assets/media/guides/dec-20261213/pack.mp4 "MWENT 0.1.1 / Fabric 26.3 · EN. This client recording uses preset cards from seal to results. It does not test server delivery.")

![Pick one of three candidates. The results show the first four cards plus your choice.](assets/media/guides/dec-20261213/pack-0.png "MWENT 0.1.1 / Fabric 26.3 · EN. Pick one of three candidates. The results show the first four cards plus your choice.")

## Learn by Playing

1. Right-click an MWENT table and select **AI Battle → Learn by Playing**, or use Learn by Playing on the MWENT start screen.
2. Identify the battlefield, hand, score and round markers. Right-click a card to inspect it.
3. Practice placement, ending turns, Orders, leaders, adjacency and passing through real actions.
4. Practice a round transition and mulligan, then play a complete match.

Lessons require no owned cards and have no entry fees, rewards or time limit. Select lessons freely. Continue Learning opens the first unfinished lesson; interrupted lessons restart their practice state. Previous / Next revisits explanations without rewinding cards or scores.

## AI practice and player matches

| Mode | Start |
| --- | --- |
| AI practice | Choose an opponent at the table and prepare a deck. The default roster lists three visible opponents per faction, 18 in all. |
| Player match | Two players join the same table, choose decks and both press Ready. The server checks owned-card decks. |
| Spectating | Join a full table or a running match to see the public field and score. Hidden hands and deck order are not revealed. |

Craft an **MWENT table** from two books, one green wool and five planks: book / green wool / book; three planks; plank / empty / plank. Starting a match does not consume the table or cards used in the deck.

Continue with [how to play](#mwent/how-to-play), [six factions](#mwent/factions) and [collections and decks](#mwent/cards-decks).

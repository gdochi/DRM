---
title: Build a bank and term deposits
slug: bank-editor
order: 86
description: Bind a bank to NPC tellers and set its currencies, interest, withdrawals and deposit products.
product: core-fabric
section: currency-editor
category: Bank Editor
status: Guide
version: 0.3.4
tags:
  - bank
  - currency
---

## Save a bank and connect an NPC

1. In DRM **Bank Editor → Bank policy**, set a name, enable the bank and set the deposit limit per currency. Switch off **Interest on basic accounts** for plain storage.
2. In **Shared currencies**, enable the currencies to accept. Choose enabled DRM currencies, including custom denominations, or CobbleDollars when available. Create: Numismatics Spur is an optional integration on Forge 1.20.1 and NeoForge 1.21.1. Saving this list updates all banks and tellers.
3. **Save** the policy. Target an NPC, choose its file in **NPC Apply → Bank**, and apply it. **Apply to NPC** is also available when Bank Editor has a target. To open it from a dialogue choice, add the **Go Bank** action. It opens the bank bound to the speaking NPC.
4. As a player, open the teller and select a currency. Enter an amount, review the server quote and confirm the deposit or withdrawal. Two tellers bound to the same policy share each player's balance.

![The player bank quote shows the deposit amount and resulting balance.](assets/media/guides/four-mods-20261129/drm-player-bank-quote.png "DRM 0.3.2 / Fabric 26.3, English UI. Read Review transaction, then choose Confirm to deposit.")

## Set interest and products

- **Real ticks** count server game ticks. **World ticks** follow world time and include sleep and forward time changes. Both clocks stop when the server is stopped or paused.
- In **Term deposits**, set the currency, period length and count, fixed rate, simple or compound interest, and early withdrawal rules. Players buy a deposit with their bank balance. Redeeming it pays back into that balance. Before maturity the product can allow accrued interest, forfeit positive interest or lock redemption.
- Use **Relation interest** for DNPC group and score adjustments. A basic account can earn interest or depreciate. Try small amounts at two tellers and check early redemption before using it with players.

Policy files live in `config/dochi_rpg_maker/banks/definitions/`, and the shared list in `config/dochi_rpg_maker/banks/settings.json`. Player balances and contracts are saved separately from policies. Customize the teller in the **Bank** layout in **GUI Maker**. [Create a currency](#core-fabric/currency-editor)

![Open Term deposits to inspect the period, rate and early withdrawal rules.](assets/media/guides/four-mods-20261129/drm-bank-editor.mp4 "DRM 0.3.4 / NeoForge 1.21.1, English UI. Built-in term products in Bank Editor.")

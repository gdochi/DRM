---
title: Invocar criaturas e criar predefinições
slug: battleworks-mob-presets
order: 218
description: Invoque uma criatura pronta e reutilize seu modelo, padrão de combate, saque, vida e movimento ocioso.
product: mob-editor
section: start
category: BattleWorks
status: Guide
version: 0.1.9
tags:
  - battleworks
  - presets
translationSource: en
translationMethod: assisted
---

## Invoque sua primeira criatura

1. Use a **BattleWorks Wand** no Criativo ou execute `/dochi_battleworks` como operador. Com o DRM instalado, você também pode abrir **BattleWorks → Mob Presets** no seletor de editores.
2. Selecione **Stone Gate Sentinel** em **Mob Presets**. Confira a prévia do modelo e o **Battle Pattern** vinculado.
3. Escolha **Summon in World**. Também é possível invocar a mesma criatura por comando. Neste exemplo, ela aparece cinco blocos à frente, na direção em que você olha.
4. Em uma área de teste, entre no Sobrevivência e se aproxime para ver os ataques. **Tendril Host** pode perder a cabeça e o braço esquerdo separadamente. **Lernaean Hydra** ganha cabeças. Use Tab para localizar IDs no comando.

```text
/dbw mob summon dochi_battleworks:stone_gate_sentinel ^ ^ ^5
```

![Veja modelos em Mob Presets e invoque Tendril Host no mundo.](assets/media/guides/four-mods-20261129/battleworks-mob-presets.mp4 "NeoForge 1.21.1, interface em inglês. Abra Mob Presets, compare modelos e invoque Tendril Host.")

## Crie uma predefinição e edite criaturas no mundo

1. Escolha **Create New**, informe um **Preset ID** exclusivo com namespace e selecione opções em **Models** e **Battle Patterns**. Abra uma pasta para pesquisar apenas naquele local.
2. Escolha a criatura **BattleWorks** ou **Dochi NPC** quando houver uma instalação compatível de DNPC. Em criaturas BattleWorks, **Loot Table ID** pode apontar para uma tabela de saque registrada no servidor.
3. Em **Stats & Movement**, defina a vida máxima e o comportamento ocioso. **Wander** usa um raio em torno do ponto de criação. **Patrol** usa pontos X,Z relativos. O multiplicador de velocidade ociosa vale fora de combate.
4. Clique em **Save** antes de invocar. O editor avisa sobre alterações pendentes ao trocar de predefinição. Para alterar uma única criatura já colocada, abra-a em **NPC Basic** do DRM e use **Apply to This Mob**.

O servidor salva as predefinições em `config/dochi_rpg_maker/mobs/battleworks_presets/`. Continue com [regiões atingíveis e quebra de partes](#mob-editor/battleworks-hit-regions) ou [salvamento de arquivos de combate](#mob-editor/battleworks-files).

As ações de disparo e projéteis do TaCZ e o padrão armado de Ashline Marshal usam uma instalação compatível do TaCZ no Forge 1.20.1 ou Fabric/NeoForge 1.21.1. A mira fixa começa desativada em instalações novas. Abra as configurações do BattleWorks pela lista **Mods** para ativá-la. No Fabric, use o Mod Menu.

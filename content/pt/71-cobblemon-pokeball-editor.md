---
title: Crie uma Poké Bola personalizada
slug: cobblemon-pokeball-editor
order: 572
description: Edite as texturas de lançamento e inventário, salve um desenho e registre um item separado.
product: drm-cobblemon-editor
section: operations
category: Poké Ball Editor
status: Guide
version: Fabric / NeoForge 0.3.2
tags:
  - cobblemon
  - pokeball
translationSource: en
translationMethod: assisted
---

## Crie um rascunho

1. Abra o **Poké Ball Editor** por `/dce` e selecione **Base ball**. Abra um desenho integrado em **Templates** ou escolha **Create New**.
2. Ajuste a textura de lançamento e o ícone do inventário separadamente. Escolha texturas de um pacote ou use as cores e ferramentas de pintura do editor. Compare o modelo lançado e o ícone na prévia.
3. Use **Save As** para salvar no servidor. Abra o arquivo novamente em **Templates → Load**. Para trocar a aparência da bola de base escolhida, aplique a alteração com essa bola selecionada.

![O editor mostra o modelo lançado, o ícone no inventário e a lista de desenhos.](assets/media/guides/four-mods-20261129/dce-pokeball-editor.png "DCE 0.3.2 / NeoForge 1.21.1, interface em inglês. Compare as duas texturas na prévia antes de registrar.")

## Registre um item separado

1. Em **Registered items**, indique um novo ID, como `dochi_cobblemon_editor:harbor_ball`. **Register current design** salva o visual e a bola de base e põe o item na fila para registro.
2. No modo solo, reinicie o Minecraft por completo. Em um servidor dedicado, confira o registro depois de reiniciar o servidor e reconectar com clientes reiniciados. Abra a bola em **Registered items** e confira o ícone e o lançamento no jogo. Antes de reiniciar um servidor dedicado, distribua as definições de `config/dochi_cobblemon_editor/pokeball_items.json` do servidor para o mesmo caminho em cada cliente.
3. Em **Crafting Recipe**, você pode ativar uma receita personalizada com ou sem forma, definir os ingredientes e a quantidade produzida e aplicar ao mundo.

[Instalação e ferramentas de operador](#drm-cobblemon-editor/cobblemon-editor-setup)

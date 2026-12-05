---
title: Salve modelos de design de Poké Bola
slug: cobblemon-pokeball-editor
order: 572
description: Edite o modelo lançado e o ícone de inventário da Poké Bola e salve o design como modelo.
product: drm-cobblemon-editor
section: operations
category: Poké Ball Editor
status: Guide
version: Fabric / NeoForge 0.3.3
tags:
  - cobblemon
  - pokeball
translationSource: en
translationMethod: assisted
---

## Crie e reabra um design

1. Abra **Poké Ball Editor** por `/dce`. Em **Templates**, selecione uma bola base, uma das oito predefinições ou um design salvo e clique em **Open template**.
2. Edite a superfície do modelo lançado com o pincel, a borracha e o conta-gotas. Arraste com o botão direito para girar o modelo e use a roda para ajustar o zoom. Abra a tampa com **Open Lid** para verificar as partes que ficam escondidas.
3. Use **Thrown ball texture** e **Inventory and slot texture** para selecionar arquivos PNG separados de um pacote de recursos. Insira um ID como `namespace:textures/file.png` e confira o modelo 3D e **Inventory preview**. Quem abrir o design precisa do mesmo pacote para ver as texturas referenciadas.
4. Use **Save As** para nomear um novo design. Reabra por **Load** ou **Templates** e use **Save** para atualizar o arquivo. Se outra pessoa tiver salvo alterações antes, recarregue o arquivo ou use **Save As** para criar uma cópia.

![Dochi Ball com a tampa aberta e o ícone de inventário visível.](assets/media/guides/dce-033/cobbleball-editor.png "DCE 0.3.3 / NeoForge 1.21.1, interface em inglês. O ícone fica à esquerda e o modelo lançado, ao centro.")

![Abra a predefinição Dochi Ball, gire o modelo e salve um novo modelo de design.](assets/media/guides/dce-033/cobbleball-template-workflow.mp4 "Gravação no jogo em DCE 0.3.3 / NeoForge 1.21.1. Selecione Dochi Ball em Templates, abra a tampa e salve com Save As.")

## Arquivos no servidor e comportamento no jogo

O servidor salva os modelos em JSON em `config/dochi_rpg_maker/cobblemon/pokeball_designs/designs/`. Para salvar ou excluir, é preciso ter permissão de edição. Em **Templates**, só os arquivos salvos podem ser excluídos.

Os dois loaders da versão 0.3.3 permitem salvar, abrir e visualizar modelos. Salvar um modelo não registra um item, altera receitas nem muda a aparência das bolas base de Cobblemon no inventário ou no lançamento. Se o mundo já usa bolas personalizadas registradas, mantenha `config/dochi_cobblemon_editor/pokeball_items.json` ao atualizar.

[Instalação e ferramentas do operador](#drm-cobblemon-editor/cobblemon-editor-setup)

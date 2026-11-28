---
title: Listas de nomes e poses integradas
slug: npc-core-names-poses
order: 1511
description: Escolha um nome individual, gerencie nomes compartilhados e aplique poses a ações e horários.
product: dochi-npc-core
section: editor
category: NPC Core
status: Guide
version: 0.1.6
tags:
  - dnpc
  - animation
translationSource: en
translationMethod: assisted
---

## Escolha nomes e gerencie as listas

- Em um NPC já colocado, digite em **Identity → Name** ou abra a lupa ao lado e selecione o idioma e o nome. Use **Save to NPC**. **Title** é um campo separado.
- Para gerenciar nomes aleatórios de novos NPCs, use o Núcleo DNPC no ar e abra **Name pools** nas configurações globais. Adicione, remova ou edite nomes por idioma e escolha **Apply**. A criação pode usar um idioma escolhido ou seguir o da interface. NPCs já colocados mantêm seus nomes.
- Em **Appearance & Model**, abra uma pasta no seletor local de PNG para buscar dentro dela. Clique na barra de caminho para voltar a uma pasta superior. A geometria e a animação GeckoLib têm seletores próprios. A busca de espécies requer Cobblemon compatível no Forge 1.20.1 ou Fabric/NeoForge 1.21.1.

## Atribua uma pose a uma ação

1. Para um NPC humanoide, abra **Animation** e escolha a linha. Por exemplo, abra **Global default** na ação ociosa e procure **Sit**. Use a busca e o filtro de reprodução. As outras poses incluem **Crawl**, **Lie Down**, **Hug** e três danças.
2. Use **Save to NPC** e confira o NPC ocioso no mundo. Volte a **Global default** para herdar a configuração compartilhada. **Use default poses** controla se ações sem configuração individual usam poses globais.
3. Para usar a pose apenas em certo horário, escolha o período e a atividade em **Schedule**, depois escolha a pose. A atividade pode herdar a configuração do NPC. Em um modelo GeckoLib, **Animation** oferece os clipes do arquivo de animação escolhido.

Veja [horários e deslocamento](#dochi-npc-core/npc-core-schedules) para adicionar e salvar períodos.

![Encontre Sit para Idle e veja o NPC sentado na prévia.](assets/media/guides/four-mods-20261129/dnpc-pose-picker.mp4 "DNPC 0.1.6 / NeoForge 1.21.1, interface em inglês. A pose de Idle está selecionada no rascunho de Animation.")

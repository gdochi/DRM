---
title: Apicultura, pesca e horários em chunks descarregados
slug: npc-core-nature-travel
order: 1513
description: Prepare trabalhos e verifique os horários e as viagens experimentais de trem do Create.
product: dochi-npc-core
section: editor
category: NPC Core
status: Guide
version: 0.1.6
tags:
  - dnpc
  - schedule
translationSource: en
translationMethod: assisted
---

## Prepare um apicultor ou pescador

1. Adicione um trabalho a um período em **Schedule** e escolha **Beekeeper** ou **Fisher**. Defina **Work area** para incluir as colmeias ou a água acessível por terra.
2. O apicultor usa colmeias ou ninhos comuns cheios. Equipe tesouras na mão principal para obter favos, ou ponha frascos vazios no armazenamento do NPC para obter mel. A configuração padrão exige a fumaça de uma fogueira. Com o armazenamento cheio, o trabalhador aguarda.
3. O pescador precisa de uma vara na mão principal e visão livre da água. Ajuste as esperas mínima e máxima. A linha e a boia aparecem ao lançar. Água rasa ou obstruída pode impedir os tesouros da pesca comum.
4. Deixe espaço no armazenamento e configure a entrega a um baú se necessário. Use **Save to NPC** e confira a colheita, o recolhimento ou a entrega no horário. Os dois trabalhos precisam do NPC e da área carregados.

![Trabalho de apicultor com favo e frasco de mel no menu.](assets/media/guides/four-mods-20261129/dnpc-beekeeper.png "DNPC 0.1.4 / NeoForge 1.21.1, interface em inglês. Escolha a colheita em Job settings e ajuste a área com Target e Area radius.")

![Horário de pesca salvo com o tempo mínimo de espera.](assets/media/guides/four-mods-20261129/dnpc-fisher.png "DNPC 0.1.4 / NeoForge 1.21.1, interface em inglês. Defina a espera da pesca em ticks.")

## Prepare um horário para chunks descarregados

- **Run day cycle while chunks are unloaded** começa desativado em cada NPC. Ative para permitir mudanças de período e movimento em rotas verificadas. A execução que altera blocos ou inventários depende da área e da integração.
- Use **World NPC Management** para ver a última posição e o estado do NPC descarregado ou pausá-lo. Quando houver bloqueio ou faltar uma rota, percorra a rota real com a área carregada.
- A viagem de trem do Create é experimental. Escolha-a no horário e configure o trem, estações e caminhos em **Train and stations**, **Boarding route** e **Alighting route**. Confira o embarque e o desembarque antes de testar com chunks descarregados.
- A entrega de pacotes e pedidos no Stock Ticker em chunks descarregados cobre Forge 1.20.1, NeoForge 1.21.1 e Fabric/NeoForge 26.3. Veja a [preparação dos trabalhos do Create](#dochi-npc-core/npc-core-create-start) para os requisitos.

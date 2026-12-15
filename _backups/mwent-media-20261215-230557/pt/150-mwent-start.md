---
title: Introdução e instalação do MWENT
slug: start
order: 1500
description: Instale MWENT ou consulte a documentação do MWENT legado.
product: mwent
category: Começando
section: play
status: Guia
version: 0.1.1
audience: Jogadores / operadores de servidor
translationSource: en
translationMethod: assisted
---

## O que é MWENT?

**MWENT** é um jogo de cartas tático usando Minecraft criaturas e exércitos. Implantar cartas em soquetes fixos de frente e verso, combinar vizinhos, ordens e habilidades de líder, e gerenciar sua mão restante para ganhar duas rodadas. Suas estratégias de facção se inspiram no standalone online. **GWENT: The Witcher Card Game**, com cartões originais e interações construídas ao redor Minecraft Campos de batalha e soquetes fixos.

O Minigames 0.1.8 não inclui mais o MWENT. Instale o MWENT separadamente para partidas e pacotes de cartas. A edição integrada anterior é o MWENT legado. [MWENT legado](#dochi-minigames/minigames-mwent)

![MWENT batalha com dez cartas de mão, frente / costas linhas, pontuação e o controle de passagem.](assets/media/guides/minigames-015-neo1211/mwent-battle.png "Minigames 0.1.5 / NeoForge 1.21.1, interface inglesa. Pontuações e marcadores redondos são deixados, sua mão está embaixo, e decks, cemitérios e passes redondos estão certos. Cada lado tem duas fileiras de nove tomadas.")

## Instalação

Instale a mesma versão do MWENT no servidor e no cliente, conforme a versão do Minecraft e o carregador de mods. MWENT funciona de forma independente.

Pare o servidor e migre uma cópia. O script do código-fonte `tools/migrate_world.py` requer Python 3.12 ou superior. Use `--game` para a raiz do jogo, `--world` para a pasta do mundo e `--out` para um caminho que ainda não exista. Confira mesas e decks em outra instância antes de mudar.

> No Fabric 1.21.1, o Minigames 0.1.7 com MWENT permitiu duas entradas com cobrança extra. No teste com 0.1.8, a segunda entrada foi bloqueada antes da cobrança.

> No Fabric 26.3, o MWENT com DRM 0.3.5, DNPC 0.1.7 e Minigames 0.1.8 falhou ao iniciar com Loader 0.19.3 e iniciou com 0.20.1. O resultado vale apenas para essa combinação.

A imagem de batalha do Minigames 0.1.5 mostra a edição integrada anterior. [histórico de cartas do MWENT legado](#mwent/releases)

## Abrir um pacote no MWENT independente

O ID da mesa independente na versão 0.1.1 é `mwent:mwent_table`. Há dez pacotes básicos. Neste exemplo de Volkar, revele as quatro cartas externas e clique no cadeado central.

![A gravação do cliente usa cartas predefinidas do lacre ao resultado. Ela não testa a entrega pelo servidor.](assets/media/guides/dec-20261213/pack.mp4 "MWENT 0.1.1 / Fabric 26.3 · EN. A gravação do cliente usa cartas predefinidas do lacre ao resultado. Ela não testa a entrega pelo servidor.")

![Escolha uma das três opções. O resultado mostra as quatro cartas iniciais e a escolhida.](assets/media/guides/dec-20261213/pack-0.png "MWENT 0.1.1 / Fabric 26.3 · EN. Escolha uma das três opções. O resultado mostra as quatro cartas iniciais e a escolhida.")

## Aprenda jogando

1. Clique com o botão direito do mouse em uma tabela MWENT e selecione **AI Battle → Learn by Playing**, ou use Learn by Playing na tela inicial MWENT.
2. Identifique o campo de batalha, mão, pontuação e marcadores redondos. Clique com o botão direito em um cartão para inspecioná-lo.
3. Colocação prática, finalização de turnos, ordens, líderes, adjacência e passar por ações reais.
4. Pratique uma transição redonda e mulligan, então jogue uma partida completa.

Lições não exigem cartões próprios e não têm taxas de entrada, recompensas ou limite de tempo. Selecione as lições livremente. Continue aprendendo abre a primeira lição inacabada; aulas interrompidas reiniciam seu estado de prática. Anterior / Próximo revisita explicações sem rebobinar cartões ou pontuações.

## Prática de inteligência artificial e partidas de jogadores

| Modo | Iniciar |
| --- | --- |
| Prática de IA | Escolha um adversário na mesa e prepare seu deck. A lista padrão mostra três por facção, 18 no total. |
| Jogo do jogador | Dois jogadores se juntam à mesma mesa, escolhem decks e ambos pressionam Pronto. O servidor verifica os baralhos de cartas. |
| Espectando | Junte-se a uma mesa completa ou a uma partida de corrida para ver o campo público e marcar. Mãos escondidas e ordem do convés não são reveladas. |

Crie um **MWENT table** de dois livros, uma lã verde e cinco tábuas: livro / lã verde / livro; três tábuas; prancha / vazio / prancha. Começar uma partida não consome a mesa ou as cartas usadas no baralho.

Continue com [como jogar ](#mwent/how-to-play), [seis facções](#mwent/factions) e [coleções e baralhos](#mwent/cards-decks).

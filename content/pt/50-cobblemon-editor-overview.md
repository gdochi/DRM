---
title: Criar Pokémon NPCs
slug: cobblemon-editor-overview
order: 500
description: Escolha os treinadores. Pokémon Lojas, curandeiros ou NPCs iniciais.
product: drm-cobblemon-editor
category: Visão geral
section: overview
status: Rascunho
version: Fabric / NeoForge 0.3.4
audience: Criadores construindo Cobblemon NPCs e lojas
tags:
  - cobblemon
  - customnpcs
  - overview
translationSource: en
translationMethod: assisted
---

## Experimente os recursos atuais

Em Criativo ou como operador, execute `/dce` ou use **DCE Core** (`dochi_cobblemon_editor:dce_core`) na aba do Criativo. O DCE inclui seu próprio núcleo. Geradores e itens que pertencem ao DRM e a vinculação de DNPC via DRM usam os respectivos mods instalados.

Na versão 0.3.4, você pode definir o que a IA sabe sobre o adversário em cada rodada do treinador. As configurações do editor e o GUI Maker ganharam oito temas de textura, incluindo Cobblemon Style.

- [Instalação atual](#drm-cobblemon-editor/cobblemon-editor-setup)
- [Gere NPCs e Pokémon com o DCE Spawner](#drm-cobblemon-editor/cobblemon-dce-spawner)
- [Pilote, instale e ajuste Cobblebikes](#drm-cobblemon-editor/cobblemon-cobblebike)
- [Contatos e chamadas no Cobblephone](#drm-cobblemon-editor/cobblemon-phone)
- [Salve modelos de design de Poké Bola](#drm-cobblemon-editor/cobblemon-pokeball-editor)
- [Entrega de Pokémon e missões externas](#drm-cobblemon-editor/cobblemon-trainer-quests)
- [IA e regras de batalha](#drm-cobblemon-editor/cobblemon-battle-rules)

Veja [criação de insígnias](#drm-cobblemon-editor/cobblemon-badges) e [apresentações de aquisição](#drm-cobblemon-editor/cobblemon-badge-presentations) para esses fluxos.

![Execute dce no jogo para abrir o seletor de editores do DCE.](assets/media/guides/four-mods-20261129/dce-standalone-menu.mp4 "DCE 0.3.2 / NeoForge 1.21.1, interface em inglês. Seletor integrado ao núcleo DCE.")

## O que você gostaria de fazer?

| Objetivo | Ferramenta |
| --- | --- |
| Um treinador com um Pokémon equipe | **Cobblemon Editor → Trainer** |
| Um Pokémon que luta diretamente | **Cobblemon Editor → Pokemon Itself** |
| Pokémon vendas, comércios e leilões | **PokéMart Editor** |
| Equipe de cura | **Nurse Joy Editor** |
| Escolhendo um primeiro Pokémon | **Starter Selector Editor** |
| Uma entrada antes de uma batalha | **Battle Presentation Maker** |

Clique com o botão direito do mouse em ar com o DRM Core e escolha uma ferramenta em **Add-on**. Crie NPCs com DNPC ou CustomNPCs.

![Editor real para o treinador Pokémon Equipe.](assets/media/guides/cobble-029-neo1211/cobble-party.png "Escolha espécie e nível, configure a batalha e aplique-a a um NPC. Versão 0.2.9 / NeoForge 1.21.1, UI em inglês.")

## Comece com um treinador.

Seguir [instalação e a primeira batalha](#drm-cobblemon-editor/cobblemon-editor-setup). Dê ao treinador um Pokémon, salve, aplique a um NPC e fale com as duas mãos vazias.

Em seguida, escolha [ equipes e rodadas ](#drm-cobblemon-editor/cobblemon-trainer-editor), [ AI e mecânica](#drm-cobblemon-editor/cobblemon-trainer-ai-party-items) e [ regras de batalha](#drm-cobblemon-editor/cobblemon-battle-rules).

## Adicionar diálogo e recompensas

Adicione uma saudação pré-batalha ou dê recompensas após o diálogo pós-batalha. Veja [condições e pós-ações](#drm-cobblemon-editor/cobblemon-conditions-rewards-pokemon).

Defina disponibilidade de revanche e períodos de espera em [encontros e revanches](#drm-cobblemon-editor/cobblemon-encounters-rematches).

## Vários papéis em um NPC

A interação com a mão vazia pode abrir um diálogo ou uma loja primeiro. Use uma **go_battle** ação em diálogo para iniciar sua batalha. **Shift+right-click** acessa funções dedicadas quando outra função aplicada toma a interação normal.

Usar NPCs separados para seus primeiros papéis torna a interação mais fácil de seguir.

## Ambientes compatíveis e instalação

Instale **DCE** e **Cobblemon** para o mesmo carregador em **Minecraft 1.21.1 / Java 21**. No Fabric, instale a Fabric API exigida e use Mod Menu para abrir as configurações. No NeoForge, use a lista de mods integrada. Em multiplayer, mantenha o carregador e os mods iguais no servidor e nos clientes.

[Instalação atual](#drm-cobblemon-editor/cobblemon-editor-setup)

---
title: Monte encontros na grama com DCE Spawner
slug: cobblemon-dce-spawner
order: 568
description: Configure Pokémon selvagens, treinadores ocultos, cenas e apresentações de batalha no DCE Spawner.
product: drm-cobblemon-editor
section: operations
category: DCE Spawner
status: Guide
version: Fabric / NeoForge 0.3.2
tags:
  - cobblemon
  - spawner
translationSource: en
translationMethod: assisted
---

## Faça Pokémon selvagens aparecerem na grama

![Abra um gerador DCE colocado e mude para Encounters.](assets/media/guides/four-mods-20261129/dce-spawner-encounter.mp4 "DCE 0.3.2 / NeoForge 1.21.1, interface em inglês. A opção Encounter mode define o tipo de encontro.")

1. Coloque um **DCE Spawner** do Criativo. O ID do bloco é `cobble_npc_core:npc_spawner`. Segure o Núcleo DCE e clique no gerador com o botão direito para editar.
2. Em **Encounters**, escolha **Wild Pokémon**. Informe os dois cantos ou marque a área no mundo. Os blocos dos cantos entram no limite. Inclua grama baixa ou alta.
3. Defina espécie, níveis, peso e chance por passo. Em **Spawn**, confira a recarga e o máximo de aparições simultâneas.
4. Salve, leve uma equipe pronta para lutar e ande entre blocos de grama na região. Um Pokémon aparece nas proximidades. Confira nome, nível e PS na interface de batalha.

![Caminhe pela grama preparada e inicie a batalha com um Shinx selvagem.](assets/media/guides/four-mods-20261129/dce-wild-encounter.mp4 "DCE 0.3.2 / Fabric 1.21.1, interface em inglês. Entrada real em um encontro configurado e início da batalha.")

![Barra de PS do Shinx selvagem depois de receber um golpe.](assets/media/guides/four-mods-20261129/dce-wild-hud.png "DCE 0.3.2 / Fabric 1.21.1, verificação no jogo. Os PS do oponente no canto superior direito mostram 99% após o ataque.")

## Adicione um treinador oculto e uma introdução

- Para **Hidden Trainer**, salve um arquivo no [Battle Scheduler](#drm-cobblemon-editor/cobblemon-battle-scheduler) com gatilho **Command** e selecione-o em **Encounters**. O treinador aparece em um espaço livre próximo com o ator, equipe e configurações de revanche do arquivo.
- Configure **Battle Presentation** e **Intro Scene**. A cena vem primeiro, depois a apresentação e a batalha. O treinador pode herdar cada opção do agendador. Um Pokémon selvagem pode seguir a regra de apresentação da espécie.
- Se ocultar o gerador em **Effects**, quem tiver permissão de edição e segurar o núcleo verá seu contorno ciano. Geradores DRM existentes usam DRM para edição.

As configurações ficam em `data/dce_spawner_encounters/<namespace>/<dimension>/<x>_<y>_<z>.json` no mundo. Ao editar o arquivo no servidor, recarregue o chunk do gerador.

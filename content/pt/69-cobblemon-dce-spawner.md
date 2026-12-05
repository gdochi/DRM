---
title: Gerar NPCs e Pokémon com o DCE Spawner
slug: cobblemon-dce-spawner
order: 568
description: Gere treinadores, configure gatilhos e gerencie NPCs ativos. Configure aparições de Pokémon e batalhas selvagens na grama.
product: drm-cobblemon-editor
section: world-tools
category: DCE Spawner
status: Guide
version: Fabric / NeoForge 0.3.3
tags:
  - cobblemon
  - spawner
translationSource: en
translationMethod: assisted
---

## Instale o gerador e escolha o modo

1. Coloque um **DCE Spawner** (`cobble_npc_core:npc_spawner`) da aba do Criativo. Com permissão de edição, clique com o botão direito segurando o **DCE Core**.
2. Escolha **Spawn Target** e confira **Spawn Method**. A primeira aba muda conforme a combinação.
3. Depois de ajustar o modo ou o gatilho, confira **Spawner enabled** e selecione **Save Spawner**. Adicionar ou remover uma fonte de NPC e usar **Save Weight** atualiza o servidor imediatamente.

| Objetivo | Spawn Target | Spawn Method | Aba |
| --- | --- | --- | --- |
| Colocar um comerciante, treinador ou outro NPC salvo | NPC | Regular Spawn | NPC Sources |
| Fazer Pokémon selvagens aparecerem no mundo | Pokémon | Regular Spawn | Pokémon Sources |
| Iniciar uma batalha ao pisar na grama | Pokémon | Grass Encounter | Wild Pokémon Setup |

![Alterne entre NPCs, geração comum de Pokémon e encontros na grama em 0.3.3.](assets/media/guides/dce-033/spawner-modes.mp4 "DCE 0.3.3 / NeoForge 1.21.1, interface em inglês. Adicione Shinx e veja a área e a chance de encontro.")

## Gere seu primeiro treinador

1. Crie um DNPC e ative **Trainer Battle** no **Trainer Editor** do DCE. Configure uma equipe **vs Trainer**, escolha **Interaction** e clique em **Apply** no NPC. Se quiser, vincule uma apresentação de batalha. Interaja com o NPC original de mãos vazias para conferir. [Configure o primeiro treinador](#drm-cobblemon-editor/cobblemon-editor-setup)
2. Reabra o mesmo NPC no editor do DNPC e use **Save to NPC → Save As** para salvar o modelo `route_trainer`. Ao atualizar a aparência ou a equipe, aplique as mudanças ao NPC original antes de salvar novamente o modelo. [Salvar um modelo DNPC](#dochi-npc-core/npc-core-templates)
3. No gerador, abra **NPC → Regular Spawn → Spawn**. Para testar perto de um caminho, escolha **While target is nearby**, **Target radius** 8, **Max active** 1 e **Cooldown (ticks)** 200. Use **Offset X/Y/Z** para colocar os pés do treinador em chão plano, defina **Random radius** como 0 e clique em **Save Spawner**.
4. Em **NPC Sources → Add NPC Source**, busque o nome e adicione o item **DNPC Template**. A lista também pode mostrar **Saved NPC** do DCE e **Filled Soul Stone**. Adicionar uma fonte ativa o gerador.
5. No Sobrevivência, entre no raio com uma equipe apta para lutar. Quando o treinador aparecer, interaja de mãos vazias para iniciar a batalha. O gatilho de aparição e o de batalha são definidos separadamente.

![Cadastre o modelo do treinador, gere-o no mundo e gerencie o NPC ativo.](assets/media/guides/dce-033/spawner-trainer-workflow.mp4 "Gravação no jogo em DCE 0.3.3 / NeoForge 1.21.1. Adicione o modelo, acione o gerador no Sobrevivência, salve o peso, ative Remove when inactive e desative o gerador para recolher o NPC.")

![Seleção de route_trainer no seletor de modelos do DNPC.](assets/media/guides/dce-033/spawner-trainer-template.png "DCE 0.3.3 / NeoForge 1.21.1, interface em inglês. Localize o modelo do treinador e adicione-o ao gerador.")

![Trail Trainer aparece ao lado do caminho.](assets/media/guides/dce-033/spawner-trainer-world.png "DCE 0.3.3 / NeoForge 1.21.1. O treinador aparece quando o jogador no Sobrevivência entra no raio do gatilho.")

## Configure gatilhos e gerencie os treinadores gerados

| Gatilho em **Spawn** | Quando os treinadores aparecem |
| --- | --- |
| **Continuous** | Repõe um NPC por vez após o intervalo se houver vaga. Ative **Require target** para também exigir um jogador elegível dentro do raio. |
| **While target is nearby** | Repõe um NPC por vez enquanto houver um jogador elegível no raio. |
| **When target enters** | Tenta gerar até **Wave size** NPCs quando o primeiro jogador elegível entra no raio. Sair e entrar de novo não gera outra leva enquanto outro jogador elegível estiver na área. |
| **On redstone pulse** | Tenta gerar até **Wave size** NPCs quando o sinal de redstone passa de desligado para ligado. Uma alavanca mantida ligada aciona o gerador uma vez. |

- Use **Conditions → Use conditions** para filtrar os jogadores. Jogadores no Criativo ou Espectador não contam. **Max active** limita os NPCs simultâneos em cada modo.
- Para variar os treinadores, defina o **Weight** de cada linha em **NPC Sources** e clique em **Save Weight**. Pesos de 300 e 100 dão uma proporção de 3:1. O ajuste vale para as próximas aparições. Use **Remove NPC** para remover uma fonte. **Remove All** aparece quando há duas ou mais fontes vinculadas.
- Veja **Active spawns** e **Last state** para conferir o total atual e o último resultado. Para parar novas aparições, desative **Spawner enabled** e salve. Para recolher os NPCs existentes, ative **Remove when inactive**, ou use **Remove All** para também limpar a lista de fontes. O modo de pulso não oferece **Remove when inactive**. Se um treinador estiver ocupado em batalha, tente novamente após o fim.

![Confira o treinador ativo e salve o peso da fonte.](assets/media/guides/dce-033/spawner-trainer-management.png "DCE 0.3.3 / NeoForge 1.21.1, interface em inglês. Active spawns mostra 1 quando o peso é salvo como 300.")

## Gere Pokémon no mundo

Em **Pokémon → Regular Spawn → Pokémon Sources**, escolha espécie, níveis mínimo e máximo e peso. Use o seletor ou um ID instalado, como `cobblemon:shinx`. Os níveis vão de 1 a 100 e os pesos de 1 a 1000. Deixe as linhas não usadas vazias. Com pesos 3 e 1, Shinx e Pidgey têm uma proporção de 3:1. Os Pokémon aparecem no mundo sem abrir uma batalha automaticamente.

Teste em solo plano com **Wave size** e **Max active** em 1. Salve, acione o gatilho e confira a espécie e o nível.

| Opção | O que controla |
| --- | --- |
| Mode | Contínuo, alvo próximo, entrada de alvo ou pulso de redstone |
| Cooldown / Max active / Wave size | Intervalo em ticks, limite simultâneo e quantidade por ativação |
| Target radius | Distância para encontrar alvos |
| Offset X/Y/Z / Random radius | Posição em relação ao bloco e raio aleatório a partir dela |
| Conditions / Effects | Condições do alvo, visibilidade e efeitos da aparição |

## Inicie batalhas selvagens na grama

1. Em **Pokémon → Grass Encounter → Wild Pokémon Setup**, preencha X/Y/Z de **First corner** e **Second corner** ou use **Select area in world**. Inclua a altura da grama curta ou alta. Os dois blocos dos cantos são incluídos e devem estar a até 32 blocos do gerador em cada eixo.
2. Informe as espécies, os níveis e os pesos. **Encounter chance per step (%)** aceita 1–100. Use 100 para testar, depois reduza. A chance ativa o encontro e os pesos determinam a espécie sorteada.
3. Em **Timing**, configure o intervalo e o limite de Pokémon ativos. Se escolher **Pre-battle scene** e **Battle presentation**, a ordem é cena, apresentação e batalha.
4. Selecione **Save Spawner**. No Sobrevivência, leve um Pokémon apto para batalha e caminhe entre blocos de grama. Confira nome, nível e PS do oponente.

![Caminhe pela grama preparada e entre numa batalha com Shinx selvagem.](assets/media/guides/four-mods-20261129/dce-wild-encounter.mp4 "Batalha em DCE 0.3.2 / Fabric 1.21.1, com a interface em inglês.")

![Confira os PS de Shinx depois de um golpe.](assets/media/guides/four-mods-20261129/dce-wild-hud.png "DCE 0.3.2 / Fabric 1.21.1. Nome, nível e PS aparecem no canto superior direito.")

No seletor do mundo, clique com o botão direito para definir o canto A e mais uma vez para B. Selecione **Apply** ou pressione Enter para preencher as seis coordenadas.

## Treinadores ocultos e mundos anteriores

Um gerador salvo em 0.3.2 abre como **Hidden Trainer (Legacy)** em 0.3.3. Em **Trainer Encounter Setup**, escolha um arquivo **Command** ativo no [Battle Scheduler](#drm-cobblemon-editor/cobblemon-battle-scheduler), com ator e perfil válidos na mesma dimensão. Mantenha o modo legado para continuar usando o bloco. Para um novo treinador, use **NPC → Regular Spawn** e as condições de encontro do próprio treinador.

Com o núcleo na mão, o editor pode localizar por seu contorno ciano um gerador oculto em **Effects**. Veja [Geradores e clones do DRM](#drm-cobblemon-editor/cobblemon-clone-library-spawner) para o bloco antigo. As fontes de Pokémon e os encontros são salvos em `data/dce_spawner_encounters/<namespace>/<dimension>/<x>_<y>_<z>.json`. Recarregue o chunk após editar o arquivo diretamente.

## Resolva problemas de aparição e batalha

| Sintoma | O que conferir |
| --- | --- |
| O modelo DNPC não aparece | Confirme que o DNPC está instalado e que o modelo foi salvo no servidor. Reabra o gerador. |
| O modo anterior continua ativo | Use **Save Spawner** e confira a mensagem de salvamento e **Spawner enabled**. |
| Caminhar na grama não abre a batalha | Confira Sobrevivência, equipe, altura da área, intervalo e chance por passo. |
| A geração comum parou | Confira redstone, condições, **Max active** e espaço no ponto de aparição. |
| O treinador aparece, mas a batalha não começa | Confira se você aplicou **Trainer Battle** e **Interaction** ao NPC original antes de salvar o modelo. Leve uma equipe apta para lutar e interaja com o NPC gerado de mãos vazias. |

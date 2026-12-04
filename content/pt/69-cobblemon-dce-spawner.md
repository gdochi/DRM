---
title: Gerar NPCs e Pokémon com o DCE Spawner
slug: cobblemon-dce-spawner
order: 568
description: Gere modelos do DNPC ou Pokémon selvagens e configure batalhas na grama no DCE 0.3.3.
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
3. Configure a fonte e o gatilho, ative **Spawner enabled** e selecione **Save Spawner**. O mundo usa a configuração anterior até você salvar.

| Objetivo | Spawn Target | Spawn Method | Aba |
| --- | --- | --- | --- |
| Colocar um comerciante, treinador ou outro NPC salvo | NPC | Regular Spawn | NPC Sources |
| Fazer Pokémon selvagens aparecerem no mundo | Pokémon | Regular Spawn | Pokémon Sources |
| Iniciar uma batalha ao pisar na grama | Pokémon | Grass Encounter | Wild Pokémon Setup |

![Alterne entre NPCs, geração comum de Pokémon e encontros na grama em 0.3.3.](assets/media/guides/dce-033/spawner-modes.mp4 "DCE 0.3.3 / NeoForge 1.21.1, interface em inglês. Adicione Shinx e veja a área e a chance de encontro.")

## Gere um modelo salvo do DNPC

Salve o NPC como modelo no DNPC. Se for um treinador, vincule a equipe, as regras da batalha e a apresentação antes de salvar. Em **NPC → Regular Spawn → NPC Sources**, selecione **Add NPC Source**, pesquise o nome e escolha a entrada **DNPC Template**. A lista também pode oferecer NPCs salvos no DCE e Soul Stones preenchidas.

Selecione uma entrada atribuída para ajustar seu peso. Um peso maior aumenta a proporção de vezes que a fonte é sorteada. Em **Spawn**, ajuste o gatilho e o local. Para testar **When target enters**, saia do raio e entre de novo. O treinador gerado usa as regras e a apresentação vinculadas.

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

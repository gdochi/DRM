---
title: Instale e faça sua primeira batalha
slug: cobblemon-editor-setup
order: 510
description: Dê a um NPC um Pokémon e comece uma batalha com o jogador.
product: drm-cobblemon-editor
category: Configuração
section: setup
status: Rascunho
version: Fabric / NeoForge 0.3.3
audience: Operadores de servidor e criadores iniciantes
tags:
  - setup
  - fabric
  - npc
translationSource: en
translationMethod: assisted
---

## Instale e abra o DCE 0.3.3 independente

Instale **DCE** e **Cobblemon** para o mesmo carregador em **Minecraft 1.21.1 / Java 21**. No Fabric, instale a Fabric API exigida e use Mod Menu para abrir as configurações. No NeoForge, use a lista de mods integrada. Em multiplayer, mantenha o carregador e os mods iguais no servidor e nos clientes.

Em Criativo ou como operador, execute `/dce` ou use **DCE Core** (`dochi_cobblemon_editor:dce_core`) na aba do Criativo. O DCE inclui seu próprio núcleo. Geradores e itens que pertencem ao DRM e a vinculação de DNPC via DRM usam os respectivos mods instalados.

Para editar um treinador integrado do Cobblemon, clique com **DCE Core** ou use `/dce editor <target>`. O núcleo DRM também funciona quando instalado. Use **Apply** na barra para atualizar o treinador e teste a equipe e as regras. O exercício abaixo usa DRM com DNPC.

**Após atualizar para 0.3.3**, abra os geradores existentes e confira o alvo e o método. Kits e o instalador de Cobblebike ficam na aba do Criativo. Abra o editor por `/dce` para ajustar o desempenho.

[Gere NPCs e Pokémon com o DCE Spawner](#drm-cobblemon-editor/cobblemon-dce-spawner) · [Pilote, instale e ajuste Cobblebikes](#drm-cobblemon-editor/cobblemon-cobblebike)

![Execute dce no jogo para abrir o seletor de editores do DCE.](assets/media/guides/four-mods-20261129/dce-standalone-menu.mp4 "DCE 0.3.2 / NeoForge 1.21.1, interface em inglês. Seletor integrado ao núcleo DCE.")

## Faça o primeiro treinador

1. Coloque um NPC. Comece com [DNPC](#dochi-npc-core/npc-core-setup) se precisar de um.
2. Use o DCE Core no ar e selecione **Trainer Editor** no seletor.
3. Comece pela equipe inicial ou use **Create New**. Em **Battle Config → General**, habilite **Trainer Battle** e escolha **Battle type → vs Trainer**.
4. Escolha um Pokémon e seu nível abaixo de **Pokemon Party**.
5. Use **Singles** e o gatilho **Interaction**.
6. **Save As** `custom/first_trainer.json`.
7. Clique com o botão direito do mouse no NPC com o DRM Core e escolha ** vs Trainer → seu arquivo → Apply vs Trainer**. Verifique o nome em **APPLIED JSON** à direita.
8. Preparar uma batalha Pokémon Em sua própria equipe, esvazie as duas mãos e fale com o NPC.

![Configurações gerais para um primeiro treinador.](assets/media/guides/cobble-029-neo1211/cobble-config.png "Verifique a Batalha do Treinador e o tipo de batalha em Battle Config → General. Name fonte escolhe o nome do perfil ou o nome NPC aplicado.")

![Arquivo do treinador anexado com sucesso em NPC Apply.](assets/media/guides/cobble-029-neo1211-flow/cobble-trainer-applied.png "Cobblemon Editor 0.2.9, DRM 0.3.1 e DNPC 0.1.3 NeoForge 1.21.1. Aplicando custom/guide_trainer.json colocado guide_trainer sob vs Trainer à direita. Salvar um documento e vincular um NPC são etapas separadas.")

## Batalhe o Pokémon em si

Escolha **Battle type → vs Cobblemon**, em seguida, definir espécies, aparência e nível. Salvar sob um nome diferente e aplicar através de ** vs Cobblemon ** em NPC Apply. Este tipo de Pokemon usa um Pokémon por rodada.

## As mudanças precisam de outra aplicação?

Alterar Pokémon, níveis ou outros conteúdos no mesmo arquivo com **Save** atualiza a próxima interação. Aplicar novamente depois de alterar o nome do arquivo ou a função NPC.

Use `/drm reload` depois de editar arquivos fora do jogo.

## Se a batalha não abrir

| Problema | Verificar |
| --- | --- |
| Editor ausente | Use DCE e Cobblemon no mesmo carregador e teste /dce |
| NPC não faz nada. | Treinador habilitado, arquivo salvo aplicado e ambas as mãos vazias |
| Diálogo/loja abre primeiro | Conecte seu diálogo com go_battle ou use outro NPC |
| Erro de jogador-equipe | Uma batalha pronta. Pokémon está na sua equipe. |

Continue com [ equipes, rodadas e recompensas](#drm-cobblemon-editor/cobblemon-trainer-editor).

## Veja o início da batalha
![Escolha batalhar no diálogo aplicado, veja a entrada e entre na batalha real.](assets/media/guides/runtime-videos-20261106/trainer-battle-start.mp4 "Cobblemon Editor 0.2.9 · DRM 0.3.1 · DNPC 0.1.3 · Cobblemon 1.8.4 / NeoForge 1.21.1, inglês. Exemplo preparado: diálogo → go_battle → apresentação → batalha.")

Após abrir a primeira batalha, adicione um objetivo de ginásio com [recompensas de insígnias](#drm-cobblemon-editor/cobblemon-badges).

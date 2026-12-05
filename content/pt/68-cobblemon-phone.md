---
title: Contatos e chamadas no Cobblephone
slug: cobblemon-phone
order: 555
description: Troque números, telefone e configure as regras de chamadas dos treinadores e do mundo.
product: drm-cobblemon-editor
section: trainer
category: Cobblephone
status: Guide
version: Fabric / NeoForge 0.3.3
tags:
  - cobblemon
  - cobblephone
translationSource: en
translationMethod: assisted
---

## Fabrique um Cobblephone

Use este padrão na bancada de trabalho. I é uma pepita de ferro, C é um lingote de cobre, G é um painel de vidro e R é pó de redstone.

```text
ICI
GRG
ICI
```

Combine qualquer Cobblephone com um dos corantes abaixo para mudar a aparência. Os contatos e o histórico ficam com o jogador mesmo se ele trocar ou perder o aparelho.

| Aparência | Corante |
| --- | --- |
| Dochi | Marrom |
| Pikachu | Amarelo |
| Eevee | Laranja |
| Gengar | Roxo |
| Snorlax | Ciano |
| Charmander | Vermelho |
| Squirtle | Azul-claro |
| Bulbasaur | Verde-limão |
| Ditto | Magenta |
| Jigglypuff | Rosa |
| Piplup | Azul |

## Troque números como jogador

1. Segure o Cobblephone na mão principal e clique com o botão direito. O ID do item básico é `dochi_cobblemon_editor:cobblephone`. Você também pode usar `/cobblephone` se tiver o aparelho.
2. Fale com um NPC configurado e escolha trocar números. Para Radical Cobblemon Trainers ou treinadores do Cobblemon, agache e clique com o aparelho. O mundo pode registrar imediatamente ou exigir uma escolha ou vitória.
3. Abra os contatos e selecione um treinador para ligar. Ao receber uma chamada, abra o aparelho para atender ou recusar. Depois de 20 segundos ela aparece como perdida. Para uma revanche, confira o contato e vá até o treinador.

Busque contatos ou marque-os como favoritos. Selecione uma chamada perdida no histórico para retornar a ligação. Em **Settings**, alterne **Silent mode** e **Casual calls**. A ficha mostra os Pokémon quando o treinador permite compartilhar essa informação.

![Abra os contatos enquanto carrega um Cobblephone.](assets/media/guides/four-mods-20261129/dce-cobblephone.mp4 "DCE 0.3.2 / NeoForge 1.21.1, interface em inglês. Tela do telefone antes de adicionar contatos.")

## Configure chamadas e regras

- No **Cobblephone Editor**, defina o diálogo inicial, falas do treinador e respostas. Vincule cada resposta a outro nó ou encerre a chamada. Salve, vincule o arquivo a chamadas normais, de revanche ou de história no contato e aplique.
- Ao configurar um NPC, habilite o contato em **Cobblephone settings** e defina o nome, o local de encontro e a apresentação. O servidor salva os diálogos das chamadas em JSON em `config/dochi_rpg_maker/cobble_npc/phone/`.
- Use a ação de troca de números `cobble_npc:phone_register` na resposta de aceitação. A resposta registra o número imediatamente. Depois que o jogador adicionar o contato, use a ação de diálogo `cobble_npc:phone_call` para agendar uma chamada de história.
- No mundo, abra **Mods Config → Cobblephone → Trainer Phone Settings** para buscar treinadores RCT e Cobblemon e definir modo de troca, primeira chamada, atrasos, intervalos e horários. Treinadores individuais do Cobblemon podem substituir os padrões da classe.
- Desligar as chamadas recebidas no mundo cancela as chamadas pendentes e tocando dos treinadores externos. Ainda é possível ligar para os contatos salvos. Os jogadores também precisam permitir chamadas normais.

Na mesma aba **Cobblephone**, administradores podem aplicar ao mundo o tema do item, a interface do DRM ou uma aparência personalizada de um pacote de recursos. Os contatos de RCT seguem o ID do treinador. Os contatos e registros dos treinadores do Cobblemon são salvos por NPC. Para permitir chamadas o dia todo, use o mesmo horário de início e fim.

Os itens usam `dochi_cobblemon_editor`. Perfis e ações mantêm os identificadores existentes `cobble_npc`. [Instale e abra DCE](#drm-cobblemon-editor/cobblemon-editor-setup)

![Trainer Phone Settings com regras da primeira chamada e horários.](assets/media/guides/four-mods-20261129/dce-trainer-phone-settings.png "DCE 0.3.2 / Fabric 1.21.1, interface em inglês. Selecione um treinador e ajuste atrasos e horários em Incoming Calls.")

---
title: Monte um banco e depósitos a prazo
slug: bank-editor
order: 86
description: Vincule um banco a atendentes PNJ e defina moedas, juros, saques e produtos.
product: core-fabric
section: currency-editor
category: Bank Editor
status: Guide
version: 0.3.4
tags:
  - bank
  - currency
translationSource: en
translationMethod: assisted
---

## Salve um banco e conecte um NPC

1. Em **Bank Editor → Bank policy** do DRM, dê um nome, habilite o banco e defina o limite de depósito por moeda. Desligue **Interest on basic accounts** para guardar valores sem juros.
2. Em **Shared currencies**, habilite as moedas aceitas. Escolha moedas DRM ativas, incluindo denominações personalizadas, ou CobbleDollars quando disponível. Spur do Create: Numismatics é uma integração opcional no Forge 1.20.1 e NeoForge 1.21.1. Salvar a lista atualiza todos os bancos e atendentes.
3. Use **Save**. Mire no NPC, selecione o arquivo em **NPC Apply → Bank** e aplique. **Apply to NPC** também está disponível quando o editor tem um alvo. Para abrir pelo diálogo, acrescente a ação **Go Bank**, que abre o banco do NPC que fala.
4. Como jogador, abra o banco e escolha a moeda. Informe o valor, confira a cotação do servidor e confirme o depósito ou saque. Dois atendentes com a mesma política compartilham o saldo de cada jogador.

![A cotação mostra o depósito do jogador e o saldo resultante.](assets/media/guides/four-mods-20261129/drm-player-bank-quote.png "DRM 0.3.2 / Fabric 26.3, interface em inglês. Leia Review transaction e escolha Confirm para depositar.")

## Configure juros e produtos

- **Real ticks** conta os ticks de jogo do servidor. **World ticks** acompanha o tempo do mundo, incluindo o sono e saltos para a frente. Os dois relógios param com o servidor desligado ou pausado.
- Em **Term deposits**, escolha moeda, duração e número de períodos, taxa fixa, juros simples ou compostos e regras de saída antecipada. O jogador aplica e resgata pelo saldo bancário. Antes do vencimento, o produto pode pagar juros acumulados, cancelar juros positivos ou bloquear o resgate.
- Use **Relation interest** para ajustes por grupo e pontuação DNPC. A conta básica pode render juros ou perder valor. Teste quantias pequenas em dois atendentes e verifique o resgate antecipado antes de abrir aos jogadores.

As políticas ficam em `config/dochi_rpg_maker/banks/definitions/`, e a lista compartilhada em `config/dochi_rpg_maker/banks/settings.json`. Saldos e contratos são salvos à parte. Personalize o atendimento no layout **Bank** do **GUI Maker**. [Crie uma moeda](#core-fabric/currency-editor)

![Abra Term deposits e veja duração, taxa e condições de resgate antecipado.](assets/media/guides/four-mods-20261129/drm-bank-editor.mp4 "DRM 0.3.4 / NeoForge 1.21.1, interface em inglês. Produtos integrados no Bank Editor.")

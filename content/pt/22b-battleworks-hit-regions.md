---
title: Regiões de impacto e partes quebráveis
slug: battleworks-hit-regions
order: 229
description: Defina onde a criatura pode ser atingida, configure reações e troque o modelo quando uma parte quebrar.
product: mob-editor
section: combat
category: BattleWorks
status: Guide
version: 0.1.9
tags:
  - battleworks
  - hitboxes
translationSource: en
translationMethod: assisted
---

## Defina uma região de impacto

1. No Mob Editor, escolha **Combat Rules → Hit Regions → Hit Detection Type → Advanced**. Use **Add** para criar uma região, como a cabeça, e informe um **Region ID** exclusivo.
2. **Center X/Y/Z** são deslocamentos em blocos a partir dos pés. **Width/Height/Depth** definem as dimensões. A caixa gira com o corpo. Ao copiar para um modelo de outro tamanho, confira as coordenadas.
3. Configure **Hit Animation Clip** para o impacto. Use **Damage to Break** e **Break Animation Clip** para a quebra após acumular dano. Com limite zero, a parte reage ao impacto, mas não quebra.
4. Escolha um **Replacement Model** completo ou indique em **Model Bone** o osso raiz a ocultar. A mudança ocorre após **Animation Duration**. Se o modelo substituto de um NPC GeckoLib do DRM usar outro arquivo de animação, selecione **Replacement Animation File**.
5. Para executar um padrão ao atingir a região, escolha-a no gatilho passivo **Hit Region**. O padrão segue seus requisitos de alvo, recarga e fila.

## Teste com Tendril Host

Execute `/dbw mob summon dochi_battleworks:tendril_host` para usar o exemplo integrado. Mire na cabeça e no braço esquerdo da própria criatura, um de cada vez, e compare a aparência a cada quebra. O exemplo mantém as duas mudanças em qualquer ordem.

Golpes próximos usam a direção da mira no servidor. Projéteis usam a trajetória da colisão. Com TaCZ compatível no Forge 1.20.1 ou Fabric/NeoForge 1.21.1, as balas também atingem regiões. Dano em área ou impactos sem trajetória utilizável causam dano comum.

As partes quebradas e o modelo substituto são salvos na criatura e restaurados ao reiniciar o servidor. Reaplique o arquivo de combate para redefinir as regiões e a aparência. **Disabled** mantém as definições e volta à verificação de dano comum. Veja [hitboxes de ataque](#mob-editor/battleworks-hitboxes) para configurar o alcance do golpe da criatura.

![A cabeça de Tendril Host muda de modelo após uma parte quebrar.](assets/media/guides/four-mods-20261129/battleworks-tendril-break.mp4 "NeoForge 1.21.1 com TaCZ. O golpe real no jogo mostra a quebra e a mudança de aparência.")

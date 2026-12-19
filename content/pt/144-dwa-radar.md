---
title: Filtrar o radar de entidades
slug: dwa-radar
order: 1420
description: Mostre só inimigos no minimapa e todas as criaturas no mapa.
product: dochi-world-atlas
category: Estilos e radar
section: display
status: Guia de uso
version: 0.1.4
audience: Jogadores e criadores
translationSource: en
translationMethod: assisted
---

## Um filtro por mapa

1. **O → Entities → Map to edit → Minimap → Mobs on minimap → Hostile only**.
2. **Map to edit → World map → Mobs on world map → All**. Para procurar animais use **Non-hostile only** e para ocultar criaturas, **Off**. Os jogadores ficam em **General → Show nearby players**.
3. **Entity marker size → Apply**. O padrão é 50% no minimapa e 75% no mapa. Cada tamanho chega a 150% sem mudar seu ícone.

![Compare o porco e o zumbi em 50% e 75%.](assets/media/guides/dwa-013/entity-icons.mp4 "Compare o porco e o zumbi em 50% e 75%.")

## Escolha os símbolos

| Marcadores | Resultado |
| --- | --- |
| Auto mob icons | Ícone próprio → espécie → categoria |
| PNG or symbol | PNG definido ou do pacote, depois categoria |
| Category symbols | Um símbolo por grupo, como uma caveira para inimigos |
| Colored dots | Vermelho para inimigos, verde para animais terrestres, azul para aquáticos, laranja para veículos e roxo para domesticados |

**Icon border** — Gold (default) / None / Category color / Dark border / Map theme.

![90 imagens de Minecraft entre os 405 IDs compatíveis. [Usar seu PNG](#dochi-world-atlas/dwa-textures).](assets/media/dwa-vanilla.png "90 imagens de Minecraft entre os 405 IDs compatíveis. [Usar seu PNG](#dochi-world-atlas/dwa-textures).")

## Se uma criatura sumir

A cada cinco ticks, o radar verifica as entidades acompanhadas pelo cliente em um raio de 128 blocos. Mostra até 128 por mapa e separa superfície e subsolo. Em geral exclui invisíveis, espectadores, suportes de armadura, itens, projéteis e partes extras. [NPCs do DRM](#dochi-world-atlas/dwa-npc-icons) têm regras próprias.

Confira a altura. O limite vertical é de 20 blocos na superfície e 6 no subsolo. Um piso entre túneis também pode esconder o marcador. Criaturas do BattleWorks sem ações de NPC nem ícone próprio podem aparecer se o servidor permitir.

Há imagens de Minecraft e dos seguintes mods quando disponíveis.

- Alex’s Mobs · Alex’s Caves · Naturalist · Critters and Companions · Aquaculture · Ecologics
- Ice and Fire · Cataclysm · Mowzie’s Mobs

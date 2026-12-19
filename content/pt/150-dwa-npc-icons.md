---
title: Ícones de NPCs do DRM e regras JSON
slug: dwa-npc-icons
order: 1450
description: Use uma placa para todas as lojas e personalize um comerciante.
product: dochi-world-atlas
category: Locais e servidor
section: server
status: Guia de uso
version: 0.1.4
audience: Criadores e operadores
translationSource: en
translationMethod: assisted
---

## Comece pelo tipo de loja

Instale o DRM para editar ícones. Na 26.3 use [DNPC](#dochi-npc-core/npc-core-setup). Abra as configurações do servidor com nível de operador 2 ou superior.

1. **O → Server settings → General → Show DRM NPC icons → Apply**. Depois abra **Map icon editor**.
2. **Defaults by type → NPC Shop JSON → Choose icon**. Ative **Default icons by type**. Pesquise entre os 1.476 ícones de [Nikoichu](https://nikoichu.itch.io/pixel-icons) ou use o filtro RPG.
3. **Size** 8–64 · **Tint** `4AB7FF` · **Minimap** / **World map** / **Show name**. Confira a prévia e use **Save and apply**. Verifique um NPC com loja atribuída.

## Personalize um arquivo ou NPC

| Escopo | Ação |
| --- | --- |
| JSON | **Add JSON exception → JSON rules → DRM JSON type → JSON file**. Escolha com Find. Em branco vale para todo o tipo. Vence o maior Priority e, em empate, a primeira regra. |
| DNPC | **Addons → Map icon → Selected NPC**. Ative o ícone, escolha a imagem e use **Save** no editor do NPC. Só esse NPC muda. |
| NPC Basic (versões anteriores) | **Map icon → Custom NPC icon**. Salve no editor principal. |

Duplique a regra, troque o arquivo e confira a prioridade. **Use default icon for this type** restaura a imagem do tipo. Só aparecem destinos registrados. O Cobblemon Editor pode adicionar treinador, Poké Mart e Nurse Joy.

Escolha uma placa dourada para as lojas e um peixe para o arquivo da peixaria com prioridade 20. Mesmo com uma regra sem arquivo de prioridade 10, aparece o peixe. O ícone individual do vendedor continua tendo preferência.

## Qual ícone aparece?

- Desativação global, NPC oculto ou condições do DRM não atendidas impedem a exibição. **Show** só supera uma regra correspondente desativada.
- NPC personalizado → regra → tipo → NPC padrão. A ordem comum é missão, teleporte, loja e diálogo.

## Alcance dos ícones

O servidor atualiza normalmente a cada segundo até 512 NPCs carregados na dimensão em um raio de 4.096 blocos, do mais próximo em diante. Ao descarregar, desaparecem. Para locais fixos use [Places](#dochi-world-atlas/dwa-places).

Xaero’s Minimap, Xaero’s World Map e JourneyMap 6 funcionam separadamente. Instale as bibliotecas de cada mapa. Xaero Fair Play oculta a camada do minimapa. Consulte [arquivos e recuperação](#dochi-world-atlas/dwa-files).

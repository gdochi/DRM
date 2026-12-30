---
title: Acompanhar missões do DRM
slug: dwa-drm-quests
order: 1430
description: Abra o diário, siga as indicações e associe coordenadas aos objetivos.
product: dochi-world-atlas
category: Acompanhamento de missões
section: quests
status: Guia de uso
version: 0.1.5
audience: Jogadores e criadores
translationSource: en
translationMethod: assisted
---

## Atravesse o rio

1. **O → World map → Show DRM quest locations automatically → Apply**. Use um mundo com DRM e um objetivo de visita ativo.
2. **M** → Clique no ícone ou no nome. Role o painel para ver descrição, progresso e recompensas. Use **Prev / Next** se houver missões no mesmo bloco X/Z.

![Journal abre Across the River no DRM. A visita à torre ainda está em 0/1.](assets/media/guides/dwa-013/drm-quest-journal.mp4 "Journal abre Across the River no DRM. A visita à torre ainda está em 0/1.")

**Track quest** → Feche o mapa. O HUD mostra até três destinos com direção e distância horizontal. A 0 m, confira a altura e o objetivo.

![Siga E para leste. A indicação desaparece na torre. A marca criada com Pin é independente.](assets/media/guides/dwa-013/drm-quest-tracking.mp4 "Siga E para leste. A indicação desaparece na torre. A marca criada com Pin é independente.")

Abra **Journal** pelo mapa do mundo ou pela lista de objetivos do DRM.

## Entenda os marcadores

| Opção | Quando aparece |
| --- | --- |
| Available quests | Exclamação amarela em NPC visível e carregado com `quest_start` |
| Active objectives | Visita, caça ou coleta disponível com local conhecido. Só o ID não fornece coordenadas. |
| Turn-in locations | Interrogação verde em NPC com `quest_turn_in` |

As condições do diálogo continuam valendo. **Stop tracking** pode deixar o local visível. Ative **Tracked quests only** para ocultar os demais. **Quests on world map** e **Quests on minimap** são independentes. **Show quest details on click** controla o painel e as ações.

Em **Quest icons**, **Map theme** acompanha a moldura. **Tinted symbols** libera **Quest symbol color**. Para os ícones originais escolha **Classic**.

Se **M → Quests** estiver vazio, confira as permissões de marcadores pessoais, objetivos ativos e missões no mapa. Se **Tracked quests only** for obrigatório, acompanhe a missão primeiro. O HUD só indica destinos acompanhados.

## Referência para criadores

Adicione este campo ao objetivo de abate ou item. O DRM verifica a conclusão. O servidor envia até 128 locais da dimensão atual.

```json
{
  "atlasLocation": {
    "dimension": "minecraft:overworld",
    "position": [120, 64, -80],
    "radius": 8
  }
}
```

Para ocultar a missão use `visibility.showOnMap = false` e para um objetivo use `"showOnMap": false`.

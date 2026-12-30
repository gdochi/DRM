---
title: Seguir misiones de DRM
slug: dwa-drm-quests
order: 1430
description: Abre el diario, sigue el HUD y asigna coordenadas a los objetivos.
product: dochi-world-atlas
category: Seguimiento de misiones
section: quests
status: Guía de uso
version: 0.1.5
audience: Jugadores y creadores
translationSource: en
translationMethod: assisted
---

## Cruza el río

1. **O → World map → Show DRM quest locations automatically → Apply**. Usa un mundo con DRM y una misión activa de visita.
2. **M** → Pulsa el icono o el nombre. Desplázate por el panel para leer descripción, progreso y recompensas. Usa **Prev / Next** si coinciden en X/Z.

![Journal abre Across the River en DRM. La visita a la torre sigue en 0/1.](assets/media/guides/dwa-013/drm-quest-journal.mp4 "Journal abre Across the River en DRM. La visita a la torre sigue en 0/1.")

**Track quest** → Cierra el mapa. El HUD muestra hasta tres destinos con rumbo y distancia horizontal. A 0 m revisa la altura y el objetivo.

![Sigue E hacia el este. El indicador desaparece en la torre. La marca de Pin es independiente.](assets/media/guides/dwa-013/drm-quest-tracking.mp4 "Sigue E hacia el este. El indicador desaparece en la torre. La marca de Pin es independiente.")

Abre **Journal** desde el mapa del mundo o la lista de objetivos de DRM.

## Interpreta las marcas

| Ajuste | Cuándo aparece |
| --- | --- |
| Available quests | Signo ! amarillo en un NPC visible y cargado con `quest_start` |
| Active objectives | Visita, caza o recolección disponible con ubicación conocida. Un ID solo no basta. |
| Turn-in locations | Interrogación verde en un NPC con `quest_turn_in` |

Las condiciones del diálogo siguen vigentes. **Stop tracking** puede dejar el lugar visible. Activa **Tracked quests only** para ocultar los demás. **Quests on world map** y **Quests on minimap** son independientes. **Show quest details on click** controla el panel y sus acciones.

En **Quest icons**, **Map theme** sigue el marco. **Tinted symbols** activa **Quest symbol color**. Para los iconos originales elige **Classic**.

Si **M → Quests** está vacío, comprueba los permisos de marcas privadas, objetivos activos y misiones en el mapa. Si se exige **Tracked quests only**, sigue la misión primero. El HUD solo guía a destinos seguidos.

## Referencia para creadores

Añade este campo al objetivo de caza o de objeto. DRM comprueba el cumplimiento. Recibes hasta 128 lugares de tu dimensión.

```json
{
  "atlasLocation": {
    "dimension": "minecraft:overworld",
    "position": [120, 64, -80],
    "radius": 8
  }
}
```

Para ocultar la misión usa `visibility.showOnMap = false` y para un objetivo usa `"showOnMap": false`.

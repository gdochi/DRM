---
title: Iconos de NPC de DRM y reglas JSON
slug: dwa-npc-icons
order: 1450
description: Usa un mismo letrero para las tiendas y personaliza a un comerciante.
product: dochi-world-atlas
category: Lugares y servidor
section: server
status: Guía de uso
version: 0.1.4
audience: Creadores y operadores
translationSource: en
translationMethod: assisted
---

## Empieza por las tiendas

Instala DRM para editar iconos. En 26.3 usa [DNPC](#dochi-npc-core/npc-core-setup). Abre los ajustes del servidor con nivel de operador 2 o superior.

1. **O → Server settings → General → Show DRM NPC icons → Apply**. Abre **Map icon editor** tras aplicar los cambios.
2. **Defaults by type → NPC Shop JSON → Choose icon**. Activa **Default icons by type**. Busca entre los 1476 iconos de [Nikoichu](https://nikoichu.itch.io/pixel-icons) o usa el filtro RPG.
3. **Size** 8–64 · **Tint** `4AB7FF` · **Minimap** / **World map** / **Show name**. Revisa la vista previa y pulsa **Save and apply**. Comprueba un NPC con tienda asignada.

## Personaliza un archivo o NPC

| Alcance | Acción |
| --- | --- |
| JSON | **Add JSON exception → JSON rules → DRM JSON type → JSON file**. Busca con Find. En blanco se aplica a todo el tipo. Gana el mayor Priority y, en empate, la primera regla. |
| DNPC | **Addons → Map icon → Selected NPC**. Activa el icono, elige la imagen y pulsa **Save** en el editor del NPC. Solo cambia ese NPC. |
| NPC Basic (solo versiones anteriores) | **Map icon → Custom NPC icon**. Guarda en el editor principal. |

Duplica la regla, cambia el archivo y revisa la prioridad. **Use default icon for this type** recupera el icono del tipo. Solo se muestran destinos registrados. Cobblemon Editor puede añadir entrenador, Poké Mart y Nurse Joy.

Prueba con un letrero dorado para las tiendas y un pez para el archivo de la pescadería con prioridad 20. Aunque una regla sin archivo tenga prioridad 10, gana el pez. El icono propio del vendedor aún tiene preferencia.

## ¿Qué icono se usa?

- El apagado global, ocultar el NPC o incumplir las condiciones de DRM impide mostrarlo. **Show** solo anula una regla coincidente desactivada.
- NPC propio → regla → tipo → NPC básico. Entre tipos comunes se priorizan misión, teletransporte, tienda y diálogo, en ese orden.

## Alcance de los iconos

El servidor actualiza normalmente cada segundo hasta 512 NPC cargados en la dimensión a 4096 bloques, empezando por los más cercanos. Al descargarse desaparecen. Para sitios fijos usa [Places](#dochi-world-atlas/dwa-places).

Xaero’s Minimap, Xaero’s World Map y JourneyMap 6 funcionan por separado. Instala las bibliotecas de cada mapa. Xaero Fair Play oculta la capa del minimapa. Consulta [archivos y recuperación](#dochi-world-atlas/dwa-files).

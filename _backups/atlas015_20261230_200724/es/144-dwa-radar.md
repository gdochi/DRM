---
title: Filtrar el radar de entidades
slug: dwa-radar
order: 1420
description: Muestra solo enemigos en el minimapa y todas las criaturas en el mapa.
product: dochi-world-atlas
category: Estilos y radar
section: display
status: Guía de uso
version: 0.1.4
audience: Jugadores y creadores
translationSource: en
translationMethod: assisted
---

## Un filtro por mapa

1. **O → Entities → Map to edit → Minimap → Mobs on minimap → Hostile only**.
2. **Map to edit → World map → Mobs on world map → All**. Para buscar animales usa **Non-hostile only** y para ocultar criaturas, **Off**. Los jugadores se activan en **General → Show nearby players**.
3. **Entity marker size → Apply**. Por defecto son 50 % en el minimapa y 75 % en el mapa. Cada uno llega al 150 % sin cambiar tu icono.

![Compara el cerdo y el zombi al 50 % y al 75 %.](assets/media/guides/dwa-013/entity-icons.mp4 "Compara el cerdo y el zombi al 50 % y al 75 %.")

## Elige los símbolos

| Marcadores | Resultado |
| --- | --- |
| Auto mob icons | Icono propio → especie → categoría |
| PNG or symbol | PNG asignado o del paquete y, en su defecto, categoría |
| Category symbols | Un símbolo por grupo, como una calavera para enemigos |
| Colored dots | Rojo para enemigos, verde para animales terrestres, azul para acuáticos, naranja para vehículos y morado para domesticados |

**Icon border** — Gold (default) / None / Category color / Dark border / Map theme.

![90 imágenes de Minecraft entre los 405 ID compatibles. [Usar un PNG propio](#dochi-world-atlas/dwa-textures).](assets/media/dwa-vanilla.png "90 imágenes de Minecraft entre los 405 ID compatibles. [Usar un PNG propio](#dochi-world-atlas/dwa-textures).")

## Si falta una criatura

Cada cinco ticks el radar consulta las entidades que sigue el cliente a 128 bloques o menos. Muestra hasta 128 por mapa y separa superficie y subsuelo. Suele excluir invisibles, espectadores, soportes, objetos, proyectiles y partes adicionales. Los [NPC de DRM](#dochi-world-atlas/dwa-npc-icons) siguen sus propias reglas.

Comprueba la altura. La diferencia máxima es de 20 bloques en superficie y 6 bajo tierra. Un suelo entre dos túneles puede ocultar la marca. Las criaturas de BattleWorks sin acciones de NPC ni icono propio pueden aparecer si el servidor lo permite.

Hay imágenes de Minecraft y de los siguientes mods cuando son compatibles.

- Alex’s Mobs · Alex’s Caves · Naturalist · Critters and Companions · Aquaculture · Ecologics
- Ice and Fire · Cataclysm · Mowzie’s Mobs

---
title: Primer recorrido con World Atlas
slug: dwa-start
order: 1400
description: Instala DWA, abre el mapa y marca el camino de vuelta al campamento.
product: dochi-world-atlas
category: Exploración
section: explore
status: Guía de uso
version: 0.1.4
audience: Jugadores y creadores
translationSource: en
translationMethod: assisted
---

**Dochi's World Atlas (DWA)** incluye mapa del mundo, minimapa y radar. Con DWA puedes explorar y marcar el campamento para volver después.

![Al girar en el cruce, la flecha rota y el norte sigue arriba en el minimapa.](assets/media/guides/dwa-013/minimap.mp4 "Al girar en el cruce, la flecha rota y el norte sigue arriba en el minimapa.")

## Instalar o sustituir MapIcon Integration

| Minecraft | Cargador | Java |
| --- | --- | --- |
| 1.20.1 | Forge | 17 |
| 1.21.1 | Fabric / NeoForge | 21 |
| 26.3 | Fabric / NeoForge | 25 |

1. Haz una copia del perfil y del terreno explorado. Quita el JAR anterior de MapIcon Integration del cliente y del servidor.
2. Instala en ambos el archivo `dochi_world_atlas-0.1.4-*.jar` correspondiente. Fabric requiere también Fabric API.
3. [CurseForge](https://www.curseforge.com/minecraft/mc-mods/dochi-s-world-atlas) también muestra versiones antiguas. Comprueba que el ID sea `dochi_world_atlas` y elimina duplicados.

Los perfiles nuevos activan ambos mapas. En los ajustes personales de **O** activa **General → Use personal settings**. Elige **World map → Enable world map** y **Minimap → Show minimap** por separado y pulsa **Apply**. Los lugares y misiones de los vídeos en inglés son ejemplos.

## Marca el campamento antes de salir

1. Apunta a la hoguera y pulsa **G**. Al alejarte, la marca se desplaza al borde del minimapa.
2. **M → My pings** abre la lista. Ponle el nombre Campamento, cierra con **M** y sigue la marca del minimapa.
3. Abre los ajustes con **O**. Cambia las teclas en **Controls → Key Binds → Dochi's World Atlas**. `[` abre el editor de lugares para operadores.

## Elige las funciones adicionales

- [Mapa y cuevas](#dochi-world-atlas/dwa-maps) · [Marcas privadas](#dochi-world-atlas/dwa-pings) · [Radar](#dochi-world-atlas/dwa-radar) — Solo DWA
- [Diario y NPC](#dochi-world-atlas/dwa-drm-quests) — Añade DRM para sus misiones e [iconos de NPC](#dochi-world-atlas/dwa-npc-icons). Xaero’s Minimap, Xaero’s World Map y JourneyMap 6 son opcionales e independientes.
- [FTB Quests](#dochi-world-atlas/dwa-ftb) · [Cobblemon](#dochi-world-atlas/dwa-textures) — Cada integración requiere su mod en una versión compatible.
- [Migración y archivos](#dochi-world-atlas/dwa-files) · [Política del servidor](#dochi-world-atlas/dwa-policy)

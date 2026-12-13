---
title: Crear Pokémon NPCs
slug: cobblemon-editor-overview
order: 500
description: Elija entrenadores, Pokémon tiendas, curanderos o NPC de inicio.
product: drm-cobblemon-editor
category: Sinopsis
section: overview
status: Proyecto
version: Fabric / NeoForge 0.3.4
audience: Edificio de creadores Cobblemon PNJs y tiendas
tags:
  - cobblemon
  - customnpcs
  - overview
translationSource: en
translationMethod: assisted
---

## Prueba las funciones actuales

En Creativo o como operador, ejecuta `/dce` o usa **DCE Core** (`dochi_cobblemon_editor:dce_core`) en su pestaña de Creativo. DCE incluye su propio núcleo. Los generadores y objetos de DRM y la vinculación de DNPC mediante DRM usan los mods correspondientes.

En la versión 0.3.4 puedes decidir qué sabe la IA sobre el rival en cada ronda del entrenador. Los ajustes del editor y GUI Maker ofrecen ocho temas de texturas nuevos, incluido Cobblemon Style.

- [Instalación actual](#drm-cobblemon-editor/cobblemon-editor-setup)
- [Genera PNJ y Pokémon con DCE Spawner](#drm-cobblemon-editor/cobblemon-dce-spawner)
- [Monta, instala y ajusta Cobblebikes](#drm-cobblemon-editor/cobblemon-cobblebike)
- [Contactos y llamadas del Cobblephone](#drm-cobblemon-editor/cobblemon-phone)
- [Guarda plantillas de diseño de Poké Ball](#drm-cobblemon-editor/cobblemon-pokeball-editor)
- [Entrega de Pokémon y misiones externas](#drm-cobblemon-editor/cobblemon-trainer-quests)
- [IA y reglas de combate](#drm-cobblemon-editor/cobblemon-battle-rules)

Consulta [crear medallas](#drm-cobblemon-editor/cobblemon-badges) y [presentaciones de obtención](#drm-cobblemon-editor/cobblemon-badge-presentations) para esos flujos.

![Ejecuta dce para abrir el selector de editores de DCE.](assets/media/guides/four-mods-20261129/dce-standalone-menu.mp4 "DCE 0.3.2 / NeoForge 1.21.1, interfaz en inglés. Selector incluido en el núcleo de DCE.")

## ¿Qué te gustaría hacer?

| Objetivo | Herramienta |
| --- | --- |
| Un entrenador con un equipo Pokémon | **Cobblemon Editor → Trainer** |
| A Pokémon que lucha directamente | **Cobblemon Editor → Pokemon Itself** |
| Pokémon ventas, comercios y subastas | **PokéMart Editor** |
| equipo de curación | **Nurse Joy Editor** |
| Elegir una primera Pokémon | **Starter Selector Editor** |
| Una entrada antes de una batalla | **Battle Presentation Maker** |

Haga clic con el botón derecho del ratón en DRM Core y elija una herramienta en **Add-on**. Crear NPCs con DNPC o CustomNPCs.

![Editor real para el equipo del entrenador Pokémon.](assets/media/guides/cobble-029-neo1211/cobble-party.png "Elige especies y niveles, configura la batalla y luego aplícala a un NPC. Versión 0.2.9 / NeoForge 1.21.1, Inglés UI.")

## Comience con un entrenador

Sigue [instalación y la primera batalla](#drm-cobblemon-editor/cobblemon-editor-setup). Dar al entrenador uno Pokémon, guardar, aplicar a un NPC y hablar con las dos manos vacías.

A continuación, elija [ equipos y rondas](#drm-cobblemon-editor/cobblemon-trainer-editor), [AI y mecánicas](#drm-cobblemon-editor/cobblemon-trainer-ai-party-items) y [reglas de batalla](#drm-cobblemon-editor/cobblemon-battle-rules).

## Añadir diálogo y recompensas

Agregue un saludo antes de la batalla o dé recompensas después del diálogo posterior a la batalla. Ver [ condiciones y post-acciones](#drm-cobblemon-editor/cobblemon-conditions-rewards-pokemon).

Establece la disponibilidad de revancha y los períodos de espera en [encuentros y revanchas](#drm-cobblemon-editor/cobblemon-encounters-rematches).

## Varios roles en un PNJ

La interacción mano-vacío puede abrir el diálogo o una tienda primero. Usa una acción **go_battle** en el diálogo para comenzar su batalla. **Shift+right-click** accede a roles dedicados cuando otro rol aplicado toma la interacción normal.

El uso de NPC separados para sus primeros roles hace que la interacción sea más fácil de seguir.

## Entornos compatibles e instalación

Instala **DCE** y **Cobblemon** para el mismo cargador en **Minecraft 1.21.1 / Java 21**. En Fabric, instala la Fabric API requerida y usa Mod Menu para abrir los ajustes. En NeoForge, usa la lista de mods integrada. En multijugador, usa el mismo cargador y los mismos mods en servidor y clientes.

[Instalación actual](#drm-cobblemon-editor/cobblemon-editor-setup)

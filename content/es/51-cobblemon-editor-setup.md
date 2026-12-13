---
title: Instalar y hacer su primera batalla
slug: cobblemon-editor-setup
order: 510
description: Dar un NPC uno Pokémon y comenzar una batalla con el jugador.
product: drm-cobblemon-editor
category: Configuración
section: setup
status: Proyecto
version: Fabric / NeoForge 0.3.4
audience: Operadores de servidores y creadores por primera vez
tags:
  - setup
  - fabric
  - npc
translationSource: en
translationMethod: assisted
---

## Instala y abre DCE 0.3.4 de forma independiente

Instala **DCE** y **Cobblemon** para el mismo cargador en **Minecraft 1.21.1 / Java 21**. En Fabric, instala la Fabric API requerida y usa Mod Menu para abrir los ajustes. En NeoForge, usa la lista de mods integrada. En multijugador, usa el mismo cargador y los mismos mods en servidor y clientes.

En Creativo o como operador, ejecuta `/dce` o usa **DCE Core** (`dochi_cobblemon_editor:dce_core`) en su pestaña de Creativo. DCE incluye su propio núcleo. Los generadores y objetos de DRM y la vinculación de DNPC mediante DRM usan los mods correspondientes.

Para editar un entrenador integrado de Cobblemon, haz clic derecho con DCE Core o usa `/dce editor <target>`. DRM Core también funciona si está instalado. Usa **Apply** en la barra para actualizar al entrenador y prueba sus reglas y equipo. El ejercicio siguiente usa DRM con DNPC.

**Al actualizar a 0.3.4**, los entrenadores existentes conservan el modo predeterminado de conocimiento de la IA. Para cambiar el tema del editor y de GUI Maker, elige una de las 12 opciones del menú desplegable de Mods Config.

[Genera PNJ y Pokémon con DCE Spawner](#drm-cobblemon-editor/cobblemon-dce-spawner) · [Monta, instala y ajusta Cobblebikes](#drm-cobblemon-editor/cobblemon-cobblebike)

![Ejecuta dce para abrir el selector de editores de DCE.](assets/media/guides/four-mods-20261129/dce-standalone-menu.mp4 "DCE 0.3.2 / NeoForge 1.21.1, interfaz en inglés. Selector incluido en el núcleo de DCE.")

## Haz que el primer entrenador

1. Coloca un PNJ. Comience con [DNPC ](#dochi-npc-core/npc-core-setup) si necesita uno.
2. Usa DCE Core en el aire y elige **Trainer Editor** en el selector.
3. Comience desde el equipo inicial o use **Create New**. En **Battle Config → General**, habilite **Trainer Battle** y elija **Battle type → vs Trainer**.
4. Elija uno Pokémon y su nivel bajo **Pokemon Party**.
5. Utilice **Singles** y el disparador **Interaction**.
6. **Save As** `custom/first_trainer.json`.
7. Haga clic con el botón derecho en el NPC con el DRM Core y elija **vs Trainer → su archivo → Apply vs Trainer **. Verifique el nombre debajo de **APPLIED JSON** a la derecha.
8. Pon un Pokémon listo para la batalla en tu propio equipo, vacía ambas manos y habla con el NPC.

![Ajustes generales para un primer entrenador.](assets/media/guides/cobble-029-neo1211/cobble-config.png "Comprobar Entrenador de batalla y tipo de batalla en Configuración de batalla → General. Name fuente elige el nombre de perfil o el nombre de NPC aplicado.")

![Archivo de entrenador adjunto con éxito en NPC Apply.](assets/media/guides/cobble-029-neo1211-flow/cobble-trainer-applied.png "Cobblemon Editor 0.2.9, DRM 0.3.1 y DNPC 0.1.3 / NeoForge 1.21.1. Aplicando custom/guide_trainer.json colocado guide_trainer bajo vs Trainer a la derecha. Guardar un documento y vincular un NPC son pasos separados.")

## Combate el Pokémon mismo

Elija **Battle type → vs Cobblemon**, luego establezca la especie, la apariencia y el nivel. Guardar bajo un nombre diferente y aplicar a través de **vs Cobblemon** en NPC Apply. Este tipo de Pokemon usa un Pokémon por ronda.

## ¿Los cambios necesitan otra aplicación?

Al cambiar Pokémon, niveles u otros contenidos en el mismo archivo con **Save** se actualiza la siguiente interacción. Vuelva a aplicar después de cambiar el nombre del archivo o la función NPC.

Usa `/drm reload` después de editar archivos fuera del juego.

## Si la batalla no se abre

| Problema | Comprobar |
| --- | --- |
| Falta editor | Usa DCE y Cobblemon para el mismo cargador y prueba /dce |
| NPC no hace nada | Habilitado Entrenador, archivo guardado aplicado y ambas manos vacías |
| Diálogo/taller abre primero | Conecte su diálogo con go_battle o utilice otro NPC |
| Error del jugador-equipo | Un Pokémon listo para la batalla está en tu equipo |

Continuar con [equipos, rondas y recompensas](#drm-cobblemon-editor/cobblemon-trainer-editor).

## Mira cómo empieza la batalla
![Elige luchar en el diálogo aplicado, observa la entrada y accede a la batalla real.](assets/media/guides/runtime-videos-20261106/trainer-battle-start.mp4 "Cobblemon Editor 0.2.9 · DRM 0.3.1 · DNPC 0.1.3 · Cobblemon 1.8.4 / NeoForge 1.21.1, inglés. Ejemplo preparado: diálogo → go_battle → presentación → batalla.")

Tras abrir la primera batalla, añade un objetivo de gimnasio con [recompensas de medallas](#drm-cobblemon-editor/cobblemon-badges).

---
title: Generar PNJ y Pokémon con DCE Spawner
slug: cobblemon-dce-spawner
order: 568
description: Genera entrenadores, configura los activadores y gestiona los PNJ activos. Configura las apariciones de Pokémon y los combates salvajes en la hierba.
product: drm-cobblemon-editor
section: world-tools
category: DCE Spawner
status: Guide
version: Fabric / NeoForge 0.3.3
tags:
  - cobblemon
  - spawner
translationSource: en
translationMethod: assisted
---

## Coloca el generador y elige un modo

1. Coloca un **DCE Spawner** (`cobble_npc_core:npc_spawner`) de la pestaña de Creativo. Con permiso de edición, haz clic derecho mientras sostienes **DCE Core**.
2. Elige **Spawn Target** y revisa **Spawn Method**. La primera pestaña cambia según la combinación.
3. Tras cambiar el modo o el activador, revisa **Spawner enabled** y pulsa **Save Spawner**. Añadir o quitar fuentes de PNJ y pulsar **Save Weight** actualiza el servidor de inmediato.

| Objetivo | Spawn Target | Spawn Method | Pestaña |
| --- | --- | --- | --- |
| Colocar un comerciante, entrenador u otro PNJ guardado | NPC | Regular Spawn | NPC Sources |
| Hacer aparecer Pokémon salvajes en el mundo | Pokémon | Regular Spawn | Pokémon Sources |
| Iniciar un combate al caminar por la hierba | Pokémon | Grass Encounter | Wild Pokémon Setup |

![Alterna entre PNJ, generación normal de Pokémon y encuentros en hierba en 0.3.3.](assets/media/guides/dce-033/spawner-modes.mp4 "DCE 0.3.3 / NeoForge 1.21.1, interfaz en inglés. Introduce Shinx y consulta el área y la probabilidad del encuentro.")

## Genera tu primer entrenador

1. Crea un DNPC y activa **Trainer Battle** en **Trainer Editor** de DCE. Configura un equipo **vs Trainer**, elige **Interaction** y pulsa **Apply** en el PNJ. Vincula una presentación si quieres usarla. Interactúa con el PNJ original con las manos vacías para comprobar la configuración. [Configura tu primer entrenador](#drm-cobblemon-editor/cobblemon-editor-setup)
2. Vuelve a abrir ese PNJ en el editor de DNPC y usa **Save to NPC → Save As** para guardar la plantilla `route_trainer`. Cuando cambies el aspecto o el equipo, aplica los cambios al PNJ original antes de guardar de nuevo la plantilla. [Guarda una plantilla de DNPC](#dochi-npc-core/npc-core-templates)
3. En el generador, abre **NPC → Regular Spawn → Spawn**. Para una prueba cerca del camino, elige **While target is nearby** y configura **Target radius** en 8, **Max active** en 1 y **Cooldown (ticks)** en 200. Usa **Offset X/Y/Z** para colocar al entrenador sobre suelo llano, pon **Random radius** en 0 y pulsa **Save Spawner**.
4. En **NPC Sources → Add NPC Source**, busca la plantilla y añade la entrada **DNPC Template**. La misma lista puede mostrar entradas **Saved NPC** de DCE y objetos **Filled Soul Stone**. Añadir una fuente activa el generador.
5. En Supervivencia, entra en el radio con un equipo capaz de combatir. Cuando aparezca el entrenador, interactúa con las manos vacías para iniciar el combate. El activador de aparición y el de combate se configuran por separado.

![Registra la plantilla de entrenador, genera el PNJ en el mundo y gestiónalo.](assets/media/guides/dce-033/spawner-trainer-workflow.mp4 "Grabación en DCE 0.3.3 / NeoForge 1.21.1. Añade la plantilla, actívala en Supervivencia, guarda el peso y, para retirar al PNJ, activa Remove when inactive y desactiva el generador.")

![Selección de route_trainer en el selector de plantillas de DNPC.](assets/media/guides/dce-033/spawner-trainer-template.png "DCE 0.3.3 / NeoForge 1.21.1, interfaz en inglés. Busca la plantilla guardada y añádela al generador.")

![Trail Trainer aparece junto al camino.](assets/media/guides/dce-033/spawner-trainer-world.png "DCE 0.3.3 / NeoForge 1.21.1. El entrenador aparece cuando el jugador en Supervivencia entra en el radio de activación.")

## Configura los activadores y gestiona los entrenadores generados

| Activador en **Spawn** | Cuándo aparecen |
| --- | --- |
| **Continuous** | Repone un PNJ a la vez cuando hay hueco y termina la espera. Activa **Require target** para exigir también un jugador válido dentro del radio. |
| **While target is nearby** | Repone un PNJ a la vez mientras haya un jugador válido en el radio. |
| **When target enters** | Intenta generar hasta **Wave size** PNJ cuando el primer jugador válido entra en la zona. Salir y volver a entrar no activa otra oleada mientras quede otro jugador válido dentro. |
| **On redstone pulse** | Intenta generar hasta **Wave size** PNJ cada vez que se enciende la señal de redstone. Una palanca que se queda encendida solo activa una oleada. |

- Usa **Conditions → Use conditions** para filtrar a los jugadores. Los jugadores en Creativo o Espectador no cuentan. **Max active** limita el número de PNJ simultáneos en cualquier modo.
- Para alternar entre entrenadores, ajusta el **Weight** de cada fila en **NPC Sources** y pulsa **Save Weight**. Con pesos de 300 y 100, la proporción de selección es 3:1. Los cambios se aplican a las próximas apariciones. Usa **Remove NPC** para quitar una fuente. **Remove All** aparece cuando hay dos o más fuentes asignadas.
- Revisa **Active spawns** y **Last state** para ver el total actual y el último resultado. Para detener nuevas apariciones, desactiva **Spawner enabled** y guarda. Para retirar los PNJ existentes, activa **Remove when inactive** o usa **Remove All** para vaciar también la lista de fuentes. El modo de pulso no admite **Remove when inactive**. Si un entrenador está bloqueado por un combate, vuelve a intentarlo al terminar.

![Comprueba el entrenador activo y guarda el peso de la fuente.](assets/media/guides/dce-033/spawner-trainer-management.png "DCE 0.3.3 / NeoForge 1.21.1, interfaz en inglés. Active spawns muestra 1 al guardar el peso en 300.")

## Genera Pokémon en el mundo

En **Pokémon → Regular Spawn → Pokémon Sources**, indica la especie, los niveles mínimo y máximo y el peso. Usa el selector o un ID instalado como `cobblemon:shinx`. Los niveles admiten 1–100 y los pesos 1–1000. Deja en blanco las filas sin usar. Con pesos 3 y 1, Shinx y Pidgey salen en proporción 3:1. Los Pokémon aparecen en el mundo sin abrir automáticamente un combate.

Prueba en llano con **Wave size** y **Max active** en 1. Guarda, activa el generador y revisa la especie y el nivel.

| Ajuste | Función |
| --- | --- |
| Mode | Continuo, objetivo cercano, entrada de objetivo o pulso de redstone |
| Cooldown / Max active / Wave size | Intervalo en ticks, límite simultáneo y cantidad por activación |
| Target radius | Distancia para detectar objetivos |
| Offset X/Y/Z / Random radius | Posición relativa al bloque y radio aleatorio alrededor de ese punto |
| Conditions / Effects | Condiciones del objetivo, visibilidad y efectos de aparición |

## Inicia un combate salvaje en la hierba

1. En **Pokémon → Grass Encounter → Wild Pokémon Setup**, introduce X/Y/Z de **First corner** y **Second corner** o usa **Select area in world**. Los bloques de ambas esquinas se incluyen y deben quedar a 32 bloques del generador como máximo en cada eje. Incluye la altura de la hierba.
2. Introduce especies, niveles y pesos. **Encounter chance per step (%)** acepta 1–100. Usa 100 para probar el área y luego bájalo. La probabilidad activa el encuentro y los pesos determinan la especie.
3. Revisa el intervalo y el máximo simultáneo en **Timing**. Si eliges **Pre-battle scene** y **Battle presentation**, el orden es escena, presentación y combate.
4. Pulsa **Save Spawner**. En Supervivencia, lleva un equipo apto para combatir y camina entre bloques de hierba. Comprueba nombre, nivel y PS del rival.

![Camina por la hierba preparada y entra en combate con un Shinx salvaje.](assets/media/guides/four-mods-20261129/dce-wild-encounter.mp4 "Combate en DCE 0.3.2 / Fabric 1.21.1, interfaz en inglés.")

![Consulta los PS de Shinx después de recibir un golpe.](assets/media/guides/four-mods-20261129/dce-wild-hud.png "DCE 0.3.2 / Fabric 1.21.1. El nombre, el nivel y los PS aparecen arriba a la derecha.")

En el selector del mundo, haz clic derecho una vez para la esquina A y otra para B. Pulsa **Apply** o Enter para rellenar las seis coordenadas.

## Entrenadores ocultos y mundos anteriores

Un generador guardado en 0.3.2 se abre como **Hidden Trainer (Legacy)** en 0.3.3. En **Trainer Encounter Setup**, elige un archivo **Command** activo del [Battle Scheduler](#drm-cobblemon-editor/cobblemon-battle-scheduler), con actor y perfil válidos en la misma dimensión. Conserva ese modo para seguir usando el bloque. Para un entrenador nuevo, usa **NPC → Regular Spawn** y sus propias condiciones de encuentro.

Con el núcleo en la mano, puedes localizar por su contorno cian un generador oculto en **Effects**. Consulta [Generadores y clones de DRM](#drm-cobblemon-editor/cobblemon-clone-library-spawner) para el bloque anterior. Las fuentes de Pokémon y los encuentros se guardan en `data/dce_spawner_encounters/<namespace>/<dimension>/<x>_<y>_<z>.json`. Recarga el chunk si editas directamente el archivo.

## Resuelve problemas de aparición y combate

| Síntoma | Qué revisar |
| --- | --- |
| No aparece la plantilla de DNPC | Comprueba que DNPC está instalado y la plantilla está guardada en el servidor. Vuelve a abrir el generador. |
| Sigue activo el modo anterior | Pulsa **Save Spawner** y revisa la confirmación y **Spawner enabled**. |
| La hierba no activa un combate | Comprueba Supervivencia, equipo, altura del área, intervalo y probabilidad por paso. |
| La generación normal se detiene | Comprueba redstone, condiciones, **Max active** y espacio de aparición. |
| El entrenador aparece, pero el combate no se inicia | Comprueba que aplicaste **Trainer Battle** e **Interaction** en el PNJ original antes de guardar la plantilla. Lleva un equipo listo para combatir e interactúa con el PNJ generado con las manos vacías. |

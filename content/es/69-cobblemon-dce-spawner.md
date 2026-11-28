---
title: Crea encuentros en hierba con DCE Spawner
slug: cobblemon-dce-spawner
order: 568
description: Configura Pokémon salvajes, entrenadores ocultos, escenas y presentaciones en DCE Spawner.
product: drm-cobblemon-editor
section: operations
category: DCE Spawner
status: Guide
version: Fabric / NeoForge 0.3.2
tags:
  - cobblemon
  - spawner
translationSource: en
translationMethod: assisted
---

## Haz aparecer Pokémon salvajes en la hierba

![Abre un generador DCE colocado y pasa a Encounters.](assets/media/guides/four-mods-20261129/dce-spawner-encounter.mp4 "DCE 0.3.2 / NeoForge 1.21.1, interfaz en inglés. Encounter mode define el tipo de encuentro.")

1. Coloca un **DCE Spawner** del modo Creativo. Su ID es `cobble_npc_core:npc_spawner`. Sostén el núcleo DCE y haz clic derecho sobre el bloque para editar.
2. En **Encounters**, elige **Wild Pokémon**. Escribe dos esquinas o selecciona la zona en el mundo. Los bloques de ambas esquinas cuentan. Incluye hierba baja o alta.
3. Ajusta especie, rango de nivel, peso y probabilidad por paso. En **Spawn**, revisa la recarga y el máximo de apariciones simultáneas.
4. Guarda, lleva un equipo listo para combatir y camina entre bloques de hierba de la región. Un Pokémon aparece en la hierba cercana. Comprueba su nombre, nivel y PS en la interfaz de batalla.

![Camina por la hierba preparada y entra en batalla con un Shinx salvaje.](assets/media/guides/four-mods-20261129/dce-wild-encounter.mp4 "DCE 0.3.2 / Fabric 1.21.1, interfaz en inglés. Entrada real a la región configurada e inicio del combate.")

![Barra de PS del Shinx salvaje después de recibir un golpe.](assets/media/guides/four-mods-20261129/dce-wild-hud.png "DCE 0.3.2 / Fabric 1.21.1, verificación en el juego. Los PS del rival arriba a la derecha muestran el 99% tras el ataque.")

## Añade un entrenador oculto y una introducción

- Para **Hidden Trainer**, guarda un archivo de [Battle Scheduler](#drm-cobblemon-editor/cobblemon-battle-scheduler) con el activador **Command** y selecciónalo en **Encounters**. El entrenador aparece en un espacio cercano despejado y usa el actor, el equipo y la configuración de revancha del archivo.
- Configura **Battle Presentation** e **Intro Scene**. Primero se reproduce la escena, luego la presentación y luego empieza el combate. Un entrenador oculto puede heredar cada ajuste del programador. Un Pokémon salvaje puede usar la regla de su especie.
- Si ocultas el bloque en **Effects**, un editor autorizado que sostenga el núcleo puede verlo con un contorno cian. Los generadores DRM existentes se editan con DRM.

Los ajustes se guardan en `data/dce_spawner_encounters/<namespace>/<dimension>/<x>_<y>_<z>.json` dentro del mundo. Si editas el archivo en el servidor, vuelve a cargar el chunk del generador.

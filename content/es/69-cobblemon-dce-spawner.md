---
title: Generar PNJ y Pokémon con DCE Spawner
slug: cobblemon-dce-spawner
order: 568
description: Genera plantillas de DNPC o Pokémon salvajes y configura combates en la hierba en DCE 0.3.3.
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
3. Configura la fuente y el activador, enciende **Spawner enabled** y selecciona **Save Spawner**. El mundo usa la configuración anterior hasta que guardes.

| Objetivo | Spawn Target | Spawn Method | Pestaña |
| --- | --- | --- | --- |
| Colocar un comerciante, entrenador u otro PNJ guardado | NPC | Regular Spawn | NPC Sources |
| Hacer aparecer Pokémon salvajes en el mundo | Pokémon | Regular Spawn | Pokémon Sources |
| Iniciar un combate al caminar por la hierba | Pokémon | Grass Encounter | Wild Pokémon Setup |

![Alterna entre PNJ, generación normal de Pokémon y encuentros en hierba en 0.3.3.](assets/media/guides/dce-033/spawner-modes.mp4 "DCE 0.3.3 / NeoForge 1.21.1, interfaz en inglés. Introduce Shinx y consulta el área y la probabilidad del encuentro.")

## Genera una plantilla guardada de DNPC

Guarda el PNJ como plantilla en DNPC. Si es un entrenador, vincula su equipo, reglas y presentación antes de guardarlo. En **NPC → Regular Spawn → NPC Sources**, pulsa **Add NPC Source**, busca el nombre y elige la entrada **DNPC Template**. La lista también puede mostrar PNJ guardados de DCE y Soul Stones llenas.

Selecciona una entrada asignada para ajustar su peso. Un peso mayor aumenta su proporción de selección. En **Spawn**, configura el activador y la posición. Para probar **When target enters**, sal del radio y vuelve a entrar. El entrenador generado usa las reglas y la presentación vinculadas.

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

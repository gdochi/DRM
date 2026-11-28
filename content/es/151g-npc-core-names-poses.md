---
title: Listas de nombres y poses integradas
slug: npc-core-names-poses
order: 1511
description: Elige un nombre individual, prepara nombres compartidos y asigna poses a acciones y horarios.
product: dochi-npc-core
section: editor
category: NPC Core
status: Guide
version: 0.1.6
tags:
  - dnpc
  - animation
translationSource: en
translationMethod: assisted
---

## Elige nombres y gestiona las listas

- En un PNJ colocado, escribe en **Identity → Name** o abre la lupa y selecciona un idioma y un nombre. Pulsa **Save to NPC**. **Title** es un campo separado.
- Para gestionar los nombres aleatorios de los PNJ nuevos, usa el núcleo DNPC en el aire y abre **Name pools** en los ajustes globales. Añade, elimina o modifica nombres por idioma y pulsa **Apply**. Al crear, puedes usar un idioma concreto o el de la interfaz. Los PNJ colocados conservan sus nombres.
- En **Appearance & Model**, abre una carpeta en el selector local de PNG para buscar dentro de ella. Pulsa la barra de ruta para subir a una carpeta superior. La geometría y las animaciones GeckoLib tienen selectores propios. La búsqueda de especies requiere Cobblemon compatible en Forge 1.20.1 o Fabric/NeoForge 1.21.1.

## Asigna una pose a una acción

1. Para un PNJ humanoide, abre **Animation** y elige la fila. Por ejemplo, abre **Global default** en la acción de reposo y busca **Sit**. Usa la búsqueda y el filtro de reproducción. También están disponibles **Crawl**, **Lie Down**, **Hug** y tres bailes.
2. Usa **Save to NPC** y observa al PNJ en reposo. Vuelve a **Global default** para heredar la configuración compartida. **Use default poses** decide si las acciones sin ajuste individual usan las poses globales.
3. Para usar una pose en un horario concreto, elige un periodo y una actividad en **Schedule** y selecciona la pose. La actividad puede heredar la configuración del PNJ. Para un modelo GeckoLib, **Animation** muestra los clips del archivo seleccionado.

Consulta [horarios y desplazamiento](#dochi-npc-core/npc-core-schedules) para añadir y guardar periodos.

![Encuentra Sit para Idle y comprueba al PNJ sentado en la vista previa.](assets/media/guides/four-mods-20261129/dnpc-pose-picker.mp4 "DNPC 0.1.6 / NeoForge 1.21.1, interfaz en inglés. La pose Idle está seleccionada en el borrador de Animation.")

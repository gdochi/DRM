---
title: Guarda plantillas de diseño de Poké Ball
slug: cobblemon-pokeball-editor
order: 572
description: Edita el modelo lanzado y el icono de inventario y guarda el diseño como plantilla.
product: drm-cobblemon-editor
section: operations
category: Poké Ball Editor
status: Guide
version: Fabric / NeoForge 0.3.3
tags:
  - cobblemon
  - pokeball
translationSource: en
translationMethod: assisted
---

## Crea y vuelve a abrir un diseño

1. Abre **Poké Ball Editor** desde `/dce`. En **Templates**, selecciona una bola base, uno de los ocho preajustes incluidos o un diseño guardado y pulsa **Open template**.
2. Edita la superficie del modelo arrojado con el pincel, la goma y el cuentagotas. Arrastra con el botón derecho para girar el modelo y usa la rueda para acercar o alejar. Usa **Open Lid** para revisar las zonas que quedan ocultas al cerrar la tapa.
3. Usa **Thrown ball texture** y **Inventory and slot texture** para elegir PNG separados de un paquete de recursos. Escribe un ID como `namespace:textures/file.png` y revisa por separado el modelo 3D y **Inventory preview**. Quien abra el diseño necesita el mismo paquete para ver las texturas referenciadas.
4. Usa **Save As** para nombrar un diseño nuevo. Vuelve a abrirlo desde **Load** o **Templates** y usa **Save** para actualizarlo. Si otra persona ha guardado cambios antes, vuelve a cargar el archivo o usa **Save As** para crear una copia.

![Dochi Ball con la tapa abierta y su icono de inventario visible.](assets/media/guides/dce-033/cobbleball-editor.png "DCE 0.3.3 / NeoForge 1.21.1, interfaz en inglés. El icono está a la izquierda y el modelo arrojado en el centro.")

![Abre el preajuste Dochi Ball, gira el modelo y guarda una plantilla nueva.](assets/media/guides/dce-033/cobbleball-template-workflow.mp4 "Grabación en DCE 0.3.3 / NeoForge 1.21.1. Elige Dochi Ball en Templates, abre la tapa y guarda con Save As.")

## Archivos del servidor y comportamiento en el juego

El servidor guarda las plantillas JSON en `config/dochi_rpg_maker/cobblemon/pokeball_designs/designs/`. Guardar y eliminar requiere permiso de edición. En **Templates** solo puedes eliminar los archivos guardados.

Ambos loaders de la versión 0.3.3 permiten guardar, cargar y previsualizar plantillas. Guardar una plantilla no registra objetos, cambia recetas ni sustituye el aspecto de las bolas base de Cobblemon en el inventario o al lanzarlas. Si tu mundo ya usa bolas personalizadas registradas, conserva `config/dochi_cobblemon_editor/pokeball_items.json` al actualizar.

[Instalación y herramientas de operador](#drm-cobblemon-editor/cobblemon-editor-setup)

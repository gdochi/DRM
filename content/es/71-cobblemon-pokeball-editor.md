---
title: Diseña una Poké Ball personalizada
slug: cobblemon-pokeball-editor
order: 572
description: Configura las texturas de lanzamiento e inventario, guarda un diseño y regístralo como objeto aparte.
product: drm-cobblemon-editor
section: operations
category: Poké Ball Editor
status: Guide
version: Fabric / NeoForge 0.3.2
tags:
  - cobblemon
  - pokeball
translationSource: en
translationMethod: assisted
---

## Crea un borrador

1. Abre **Poké Ball Editor** desde `/dce` y elige una **Base ball**. Abre un diseño integrado en **Templates** o elige **Create New**.
2. Configura por separado la textura arrojada y el icono del inventario. Usa texturas de un paquete o los colores y las herramientas de pintura del editor. Compara el modelo y el icono en la vista previa.
3. Usa **Save As** para guardar el diseño en el servidor y **Templates → Load** para volver a abrirlo. Para cambiar el aspecto de la bola base seleccionada, aplica el diseño con esa bola seleccionada.

![El editor muestra el modelo arrojado, el icono del inventario y la lista de diseños.](assets/media/guides/four-mods-20261129/dce-pokeball-editor.png "DCE 0.3.2 / NeoForge 1.21.1, interfaz en inglés. Compara las dos texturas antes de registrar el objeto.")

## Registra un objeto aparte

1. En **Registered items**, indica un ID nuevo, por ejemplo `dochi_cobblemon_editor:harbor_ball`. **Register current design** guarda el aspecto y la bola base y deja el registro pendiente.
2. En solitario, reinicia Minecraft por completo. En un servidor dedicado, comprueba el registro después de reiniciar el servidor y volver a entrar desde clientes reiniciados. Abre la bola en **Registered items** y comprueba su icono y aspecto al lanzar. Antes de reiniciar un servidor dedicado, distribuye sus definiciones de `config/dochi_cobblemon_editor/pokeball_items.json` a la misma ruta de cada cliente.
3. En **Crafting Recipe**, puedes activar una receta personalizada con o sin forma. Indica los ingredientes y cuántas unidades crea y aplica al mundo.

[Instalación y herramientas de operador](#drm-cobblemon-editor/cobblemon-editor-setup)

---
title: Regiones de impacto y partes rompibles
slug: battleworks-hit-regions
order: 229
description: Define las regiones que pueden recibir impactos, sus reacciones y el modelo después de romper una parte.
product: mob-editor
section: combat
category: BattleWorks
status: Guide
version: 0.1.9
tags:
  - battleworks
  - hitboxes
translationSource: en
translationMethod: assisted
---

## Define una región de impacto

1. En Mob Editor, elige **Combat Rules → Hit Regions → Hit Detection Type → Advanced**. Usa **Add** para crear una región, por ejemplo la cabeza, y asigna un **Region ID** único.
2. **Center X/Y/Z** son desplazamientos en bloques desde los pies. **Width/Height/Depth** definen el tamaño. La caja gira con el cuerpo. Comprueba las coordenadas al copiarla a un modelo de otro tamaño.
3. Configura **Hit Animation Clip** para los impactos. Usa **Damage to Break** y **Break Animation Clip** para la rotura por daño acumulado. Con un umbral de cero, la región reacciona al impacto sin romperse.
4. Elige un **Replacement Model** completo o el hueso raíz que quieras ocultar en **Model Bone**. El cambio ocurre al terminar **Animation Duration**. Si el modelo alternativo de un PNJ GeckoLib de DRM usa otro archivo de animación, indica **Replacement Animation File**.
5. Para ejecutar un patrón tras un impacto, selecciona la región en el activador pasivo **Hit Region**. Se aplican las condiciones de objetivo, la recarga y la cola del patrón.

## Prueba con Tendril Host

Ejecuta `/dbw mob summon dochi_battleworks:tendril_host` para invocar el ejemplo integrado. Apunta al brazo izquierdo de la criatura y a su cabeza por separado. Observa su aspecto tras cada rotura. El ejemplo conserva ambos cambios en cualquier orden.

El cuerpo a cuerpo usa la dirección de mirada que conoce el servidor. Los proyectiles usan la trayectoria de colisión. Con TaCZ compatible en Forge 1.20.1 o Fabric/NeoForge 1.21.1, las balas también detectan regiones. El daño de área o sin trayectoria utilizable aplica daño normal.

Las roturas y el modelo se guardan con la criatura y se restauran al reiniciar el servidor. Vuelve a aplicar su archivo de combate para restablecer las regiones y la apariencia. **Disabled** conserva las definiciones y vuelve al daño normal. Consulta [hitboxes de ataque](#mob-editor/battleworks-hitboxes) para configurar el volumen del golpe que hace la criatura.

![La cabeza de Tendril Host cambia de modelo al romperse una parte.](assets/media/guides/four-mods-20261129/battleworks-tendril-break.mp4 "NeoForge 1.21.1 con TaCZ. Una partida real muestra el impacto, la rotura y el cambio de aspecto.")

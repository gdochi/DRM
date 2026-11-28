---
title: Invocar criaturas y crear preajustes
slug: battleworks-mob-presets
order: 218
description: Invoca una criatura integrada y reutiliza su modelo, patrón de batalla, botín, salud y movimiento en reposo.
product: mob-editor
section: start
category: BattleWorks
status: Guide
version: 0.1.9
tags:
  - battleworks
  - presets
translationSource: en
translationMethod: assisted
---

## Invoca tu primera criatura

1. Usa **BattleWorks Wand** en Creativo o ejecuta `/dochi_battleworks` como operador. Con DRM instalado, también puedes abrir **BattleWorks → Mob Presets** en el selector de editores.
2. Selecciona **Stone Gate Sentinel** en **Mob Presets**. Comprueba la vista previa del modelo y su **Battle Pattern** vinculado.
3. Elige **Summon in World**. También puedes invocar la misma criatura con un comando. Este ejemplo la coloca cinco bloques por delante, hacia donde miras.
4. Cambia a Supervivencia en una zona de prueba y acércate para ver sus ataques. **Tendril Host** permite romper la cabeza y el brazo izquierdo por separado. **Lernaean Hydra** desarrolla más cabezas. Usa Tab para ver los ID en el comando.

```text
/dbw mob summon dochi_battleworks:stone_gate_sentinel ^ ^ ^5
```

![Explora modelos en Mob Presets e invoca a Tendril Host en el mundo.](assets/media/guides/four-mods-20261129/battleworks-mob-presets.mp4 "NeoForge 1.21.1, interfaz en inglés. Abre Mob Presets, compara modelos e invoca a Tendril Host.")

## Crea un preajuste y edita criaturas colocadas

1. Elige **Create New**, da al borrador un **Preset ID** único con espacio de nombres y selecciona entradas en **Models** y **Battle Patterns**. Abre una carpeta para limitar la búsqueda a esa ubicación.
2. Elige la criatura **BattleWorks** o **Dochi NPC** si tienes una instalación compatible de DNPC. Con una criatura BattleWorks, **Loot Table ID** puede apuntar a una tabla de botín registrada en el servidor.
3. Usa **Stats & Movement** para ajustar la salud máxima y el comportamiento en reposo. **Wander** usa un radio alrededor del punto de aparición. **Patrol** usa puntos X,Z relativos. El multiplicador de velocidad en reposo se aplica fuera de combate.
4. Usa **Save** antes de invocar. Al cambiar de preajuste, el editor pregunta qué hacer con los cambios pendientes. Para modificar una sola criatura colocada, ábrela desde **NPC Basic** de DRM y usa **Apply to This Mob**.

El servidor guarda los preajustes en `config/dochi_rpg_maker/mobs/battleworks_presets/`. Continúa con [regiones de impacto y roturas](#mob-editor/battleworks-hit-regions) o [guardar archivos de combate](#mob-editor/battleworks-files).

Los disparos y proyectiles específicos de TaCZ y el patrón armado de Ashline Marshal usan una instalación compatible de TaCZ en Forge 1.20.1 o Fabric/NeoForge 1.21.1. La fijación de objetivo empieza desactivada en instalaciones nuevas. Actívala desde los ajustes de BattleWorks de la lista **Mods**. En Fabric, abre los ajustes con Mod Menu.

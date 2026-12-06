---
title: Configurar el disparo con dos armas
slug: warfare-dual-wield
order: 366
description: Equipa dos pistolas TaCZ y comprueba el disparo y las recargas independientes.
product: dochi-warfare
category: Integración de armas
section: integrations
status: Published
version: 0.3.4
translationSource: en
translationMethod: assisted
---

En DW 0.3.4, **Double-Handed** permite que un PNJ use pistolas TaCZ compatibles en ambas manos. Está disponible en Forge 1.20.1, NeoForge 1.21.1 y Fabric 1.21.1. Prepara un PNJ de DNPC o CustomNPCs y consulta la [instalación según el cargador](#dochi-warfare/warfare-setup).

## 1. Equipar la mano derecha y la izquierda

1. Abre el PNJ con **DW Npc Core** y activa **Gun → Double-Handed**. Deja **Shared Set** desactivado para configurar cada mano por separado.
2. En **R-Hand → Current**, abre **Search Gun** con la lupa y elige una pistola TaCZ. Repite en **L-Hand → Current**. **TaCZ Catalog** muestra las armas instaladas y **Player Inv** muestra tu inventario. Busca por nombre o ID, pulsa el icono y después **Select**.
3. Comprueba las dos armas en la vista previa del PNJ y pulsa **Save** en la barra superior.

![El interruptor de disparo doble y la vista previa del PNJ](assets/media/guides/dw-034-dual-wield/gun-controls.png "Forge 1.20.1 / compilación inicial de DW 0.3.4. Comprueba que Double-Handed esté activo en Gun.")

![Selección de la Glock 17 del inventario para la mano izquierda](assets/media/guides/dw-034-dual-wield/search-gun.mp4 "Forge 1.20.1 / compilación inicial de DW 0.3.4. En el editor actual, abre el selector con Search Gun en L-Hand.")

![Glock 17 seleccionada en Player Inv con Select disponible](assets/media/guides/dw-034-dual-wield/offhand-inventory.png "Elige Player Inv, busca por nombre, pulsa el icono del arma y confirma con Select.")

## 2. Configurar las manos y los conjuntos

- **Current** — Edita el arma y el daño de la mano seleccionada.
- **Assigned** — Usa un ajuste predefinido. Selecciónalo y pulsa Assign This Preset.
- **Random at Spawn** — Elige una opción válida al aparecer. El porcentaje de cada opción se calcula sobre el peso total de las opciones válidas.
- **Shared Set** — Guarda y aplica ambas manos en un solo ajuste. Cada mano conserva su propio ajuste de daño.

![Tres opciones de Random at Spawn y sus porcentajes en L-Hand](assets/media/guides/dw-034-dual-wield/left-hand-random.png "NeoForge 1.21.1 / DW 0.3.4. Los pesos 2, 1 y 1 dan 50%, 25% y 25%. Las casillas sirven para eliminar varias opciones. Pulsa una fila para editarla.")

Con MS-Mobius Gunspack instalado, selecciona una vez un par **Mobius Scorpion Twins** compatible para equipar ambas manos. El nombre visible depende del idioma del paquete de armas.

![Vista previa del PNJ con ambas manos equipadas tras seleccionar un arma doble](assets/media/guides/dw-034-dual-wield/twins-preview.png "Captura de NeoForge 1.21.1 / DW 0.3.3. Revisa las dos manos tras seleccionar el par.")

## 3. Comprobar el disparo y la recarga izquierda

En **Senses**, selecciona la postura **Ranged** y, en **Targets**, elige una criatura de prueba. Activa **Reload / Supply Ammo** en **Ammo**, guarda y coloca el objetivo dentro del alcance y a la vista.

![El PNJ dispara de frente, avanza, recarga la mano izquierda y vuelve a disparar](assets/media/guides/dw-034-dual-wield/dual-fire.mp4 "Forge 1.20.1 / DW 0.3.4 / CustomNPCs. Hacia el tercer segundo, observa la recarga izquierda mientras la derecha sigue disparando.")

![Vista frontal del PNJ apuntando con ambas pistolas](assets/media/guides/dw-034-dual-wield/both-hands-aim.png "La mano derecha del PNJ aparece a la izquierda de la imagen.")

![El PNJ mantiene la pistola derecha al frente y baja la izquierda](assets/media/guides/dw-034-dual-wield/left-hand-reload.png "Recarga izquierda. La derecha puede seguir disparando si tiene munición y se cumplen las condiciones de disparo.")

Cada mano lleva su propia cuenta de cartuchos y tiempo de recarga. Activa **Independent Reload Setup** para asignar una política de recarga propia a la izquierda. Si está desactivado, usa la política de la derecha. **Combined RPM** fija la cadencia objetivo compartida. Con 0 se aplica la política de Fire Rate.

## Si solo dispara una mano

- Comprueba **Double-Handed**, las dos pistolas TaCZ compatibles y **Save**. Las armas de PointBlank y SuperbWarfare usan la integración normal.
- Con **Shared Set**, revisa las dos ranuras del conjunto. **Random at Spawn** requiere una opción válida.
- Revisa la visibilidad, el objetivo y la munición de reserva. Las manos pueden empezar y terminar sus recargas en momentos distintos.

[Munición y recarga](#dochi-warfare/warfare-reload-ammo) · [Integración de armas](#dochi-warfare/warfare-gun-integrations)

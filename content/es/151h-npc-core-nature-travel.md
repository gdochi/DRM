---
title: Apicultura, pesca y horarios en chunks descargados
slug: npc-core-nature-travel
order: 1513
description: Prepara trabajos y comprueba qué pueden hacer los horarios descargados y los trenes experimentales de Create.
product: dochi-npc-core
section: editor
category: NPC Core
status: Guide
version: 0.1.6
tags:
  - dnpc
  - schedule
translationSource: en
translationMethod: assisted
---

## Prepara un apicultor o pescador

1. Añade un trabajo a un periodo en **Schedule** y elige **Beekeeper** o **Fisher**. Define **Work area** para incluir las colmenas o agua accesible desde tierra.
2. Los apicultores usan colmenas o nidos normales llenos. Pon tijeras en la mano principal para panales o frascos vacíos en el almacén del PNJ para miel. La configuración inicial requiere humo de hoguera. Si falta espacio, el trabajador espera.
3. Los pescadores necesitan una caña en la mano principal y una vista despejada del agua. Ajusta las esperas mínima y máxima. Al lanzar se ven el hilo y la boya. El agua poco profunda u obstruida puede impedir los tesoros de la pesca normal.
4. Deja espacio en el almacén y configura la entrega a un cofre si hace falta. Pulsa **Save to NPC** y comprueba la cosecha, la recogida o la entrega durante el horario. Ambos trabajos requieren un PNJ y zona cargados.

![Trabajo de apicultor con panal y frasco de miel en el menú.](assets/media/guides/four-mods-20261129/dnpc-beekeeper.png "DNPC 0.1.4 / NeoForge 1.21.1, interfaz en inglés. Elige la cosecha en Job settings y ajusta la zona con Target y Area radius.")

![Horario de pesca guardado con el tiempo de espera mínimo.](assets/media/guides/four-mods-20261129/dnpc-fisher.png "DNPC 0.1.4 / NeoForge 1.21.1, interfaz en inglés. Introduce la espera en ticks.")

## Prepara un horario para chunks descargados

- **Run day cycle while chunks are unloaded** empieza desactivado en cada PNJ. Actívalo para cambiar de periodo y avanzar por rutas verificadas. Los trabajos que modifican bloques o inventarios dependen de la zona y de la integración.
- Usa **World NPC Management** para ver la última posición y el estado del PNJ descargado o pausarlo. Si un destino está bloqueado o falta una ruta, prueba la ruta real con la zona cargada.
- Los trenes de Create son experimentales. Selecciona el viaje en el horario y configura el tren, las estaciones y los recorridos en **Train and stations**, **Boarding route** y **Alighting route**. Comprueba la subida y bajada antes de probar la descarga de chunks.
- La entrega de paquetes y los pedidos con Stock Ticker en chunks descargados cubren Forge 1.20.1, NeoForge 1.21.1 y Fabric/NeoForge 26.3. Consulta la [preparación de trabajos de Create](#dochi-npc-core/npc-core-create-start) para ver los requisitos.

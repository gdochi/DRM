---
title: Publicar lugares compartidos
slug: dwa-places
order: 1440
description: Marca un mercado que siga visible aunque se descargue el chunk.
product: dochi-world-atlas
category: Lugares y servidor
section: server
status: Guía de uso
version: 0.1.4
audience: Creadores y operadores
translationSource: en
translationMethod: assisted
---

## Crea Market como operador

Los lugares conservan sus coordenadas X/Z en ambos mapas internos. Marca el edificio y usa un [icono de NPC](#dochi-world-atlas/dwa-npc-icons) para el comerciante ambulante.

1. Entra en la dimensión con nivel de operador 2 o superior. Pulsa `[` o **M → Places → Edit**. Busca **Save map** arriba.
2. Acércate y haz clic derecho en un punto libre. Escribe Market en **Place name**, elige la tienda en **Place icon** y revisa X/Z.

![La tienda está en X −8, Z 3. Unsaved changes indica que falta publicarla.](assets/media/guides/dwa-013/shared-place-editor.mp4 "La tienda está en X −8, Z 3. Unsaved changes indica que falta publicarla.")

## Publicar y comprobar

**Save map** → **Map saved to the server for this dimension.** Vuelve a **M → Places** en la misma dimensión. Selecciona Market y usa **Ping here** para orientarte en el [mapa normal](#dochi-world-atlas/dwa-maps).

- Selecciona un lugar para cambiar nombre o icono, o usa **Delete**. Guarda de nuevo. Al cerrar puedes descartar cambios.
- Solo se guarda la dimensión actual. Nombres de 1 a 64 caracteres, no vacíos. Hasta 128 lugares por dimensión, sujetos al límite total de 64 KiB del perfil.

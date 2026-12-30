---
title: Perfiles, migración y soluciones
slug: dwa-files
order: 1455
description: Encuentra perfiles, marcas, terreno e imágenes y resuelve conflictos al guardar.
product: dochi-world-atlas
category: Lugares y servidor
section: server
status: Guía de uso
version: 0.1.4
audience: Creadores y operadores
translationSource: en
translationMethod: assisted
---

## Qué guardar

| Ubicación | Ruta | Contenido |
| --- | --- | --- |
| Servidor | `config/dochi_world_atlas/default.json` | Perfil inicial, ajustes y lugares |
| Servidor | `config/dochi_world_atlas/active.txt` | Nombre del JSON activo |
| Cliente | `config/dochi_world_atlas/client/display.json` | Preferencias visuales |
| Cliente | `config/dochi_world_atlas/client/pings/` | Marcas y destino |
| Cliente | `dochi_world_atlas_cache/` | Terreno explorado |
| DRM | `config/dochi_rpg_maker/assets/textures/icons/` | PNG del servidor y carpeta `nikoichu/` |

Copia la carpeta de perfiles, los recursos DRM y el mundo. Cada NPC guarda su configuración. Marcas y terreno se separan por cuenta, dirección del servidor o carpeta del mundo y dimensión.

## Migrar desde MapIcon

Si falta una carpeta nueva, DWA reutiliza la anterior. Revisa ambas antes de crear una vacía.

- `config/dochi_mapicon_integration/` → `config/dochi_world_atlas/`
- `dochi_mapicon_cache/` → `dochi_world_atlas_cache/` · Lee `.dmi` y da prioridad a `.dwa`.
- Se conservan teclas, datos de NPC y rutas antiguas. Usa `dochi_world_atlas` para paquetes nuevos. Recompila los complementos Java con `net.dochi.worldatlas`.

Las mayúsculas y omitir el puerto predeterminado `25565` no cambian el servidor. Otros puertos tienen cachés separadas. DWA copia los mosaicos antiguos que encuentra y conserva los originales.

## Guardar el perfil correcto

**Load** abre un borrador. **Save and apply** y **Save as and apply** activan el perfil guardado. Comprueba **Active**. Si otro operador cambió el perfil o NPC, anota los cambios antes de **Reload saved settings**. Se descarta el borrador. Selecciona de nuevo el NPC y reaplica solo lo necesario.

Si falla el guardado del icono, el servidor conserva el perfil anterior. Revisa el archivo activo antes de reintentar. Cada perfil admite hasta 128 reglas JSON y 64 dimensiones en 64 KiB.

## Soluciones

- **Forge 1.20.1** — Actualiza ambos lados para guardar mapas grandes por partes.
- Si el archivo de marcas es ilegible, al guardar se crea una copia `.bak`.
- **M / O** — Revisa teclas, JAR del cliente y servidor y [política](#dochi-world-atlas/dwa-policy). Apagar ambos mapas detiene el registro.
- **PNG** — Para [NPC de DRM](#dochi-world-atlas/dwa-npc-icons) coloca `vendor.png` en icons y usa **External images** o escribe `dochi_rpg_maker:textures/icons/vendor.png`. Usa PNG estático de 32×32 o 64×64, máximo 1024×1024. Recarga el paquete si reutilizas el ID.
- Terreno anterior tras reiniciar el mundo — Cierra el juego. Copia y aparta la caché activa. Conserva el original hasta comprobar el mapa nuevo.
- `recovered.json` — Consulta el registro y repara una copia del perfil. Revisa tamaño y rutas antes de aplicarlo.

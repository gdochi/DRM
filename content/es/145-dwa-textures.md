---
title: PNG propios y Cobblemon
slug: dwa-textures
order: 1425
description: Cambia el cerdo, define iconos por mod y distingue formas y Pokémon variocolor.
product: dochi-world-atlas
category: Estilos y radar
section: display
status: Guía de uso
version: 0.1.4
audience: Jugadores y creadores
translationSource: en
translationMethod: assisted
---

## Cambia el icono del cerdo

1. Guarda un PNG cuadrado transparente en tu paquete de recursos en `assets/pack/textures/pig.png` y activa el paquete en cada cliente. El servidor solo comparte la ruta.
2. **M** → Pasa el cursor sobre el cerdo para ver el ID. Abre **O → Entities → Edit entity textures**.
3. **Entity ID** → `minecraft:pig` · **Texture PNG path** → `pack:textures/pig.png`. Revisa la vista previa y pulsa **Select → Apply**. Prueba **Auto mob icons** o **PNG or symbol**.

Ambos mapas comparten hasta 128 ID. Busca con **Next entry** y elimina con **Delete → Apply**. Usa minúsculas y evita `..`

## Rutas del paquete

`assets/dochi_world_atlas/textures/radar/`

| Destino | Ruta relativa |
| --- | --- |
| `example:forest/deer` | `example/forest/deer.png` |
| Predeterminado del mod | `example/_default.png` |
| Vaca incluida | `species/minecraft/cow.png` |
| `cobblemon:pokemon/eevee` | `cobblemon/pokemon/eevee.png` |

## Cobblemon

Con Cobblemon, pasa el cursor para ver el número de Pokédex y la clave. La especie tiene prioridad sobre `cobblemon:pokemon`.

Orden para formas variocolor — `species_form_shiny.png` → `species_form.png` → `species_shiny.png` → `species.png`.

Usa nombres en minúsculas y guiones bajos para espacios. Omite la forma normal. DWA no incluye dibujos de Pokémon. Sin imagen verás tipo principal y especie. Una estrella dorada indica variocolor.

Por ejemplo, usa `eevee_shiny.png` y `eevee.png`. Para `addon:example` usa `addon/example.png`. DWA también busca en `assets/cobblemon/textures/gui/pokemon/` y `assets/cobblemon/textures/sprites/`.

## Filtros del paquete de datos

`data/dochi_world_atlas/tags/entity_type/radar/` usa `entity_types` en Forge 1.20.1.

`hide.json` tiene prioridad sobre `include.json`, `friendly.json`, `hostile.json`, `icon_only.json`. No anulan la invisibilidad ni las restricciones de NPC. Ejemplo para incluir una entidad opcional.

```json
{"values":[{"id":"example:forest/deer","required":false}]}
```

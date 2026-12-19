---
title: Preferencias y políticas del servidor
slug: dwa-policy
order: 1445
description: Permite elegir el mapa sin permitir el radar de enemigos.
product: dochi-world-atlas
category: Lugares y servidor
section: server
status: Guía de uso
version: 0.1.4
audience: Creadores y operadores
translationSource: en
translationMethod: assisted
---

## Identifica los ajustes activos

Pulsa **O** o abre Dochi's World Atlas en la lista de mods (Mod Menu en Fabric). El menú inicial y los usuarios sin permisos abren **Personal settings**. Los operadores de nivel 2 o superior pueden usar **General → Server settings** dentro del mundo. Con DRM también está **Mods Config → Dochi's World Atlas**.

Pulsa **Apply** antes de cambiar. En servidores dedicados o LAN, abre **Global features** como operador o **Server policy** como jugador. En partida privada prevalecen los ajustes personales.

| Política | Efecto |
| --- | --- |
| Player choice | Preferencias personales si están activas, si no las del servidor. |
| Force on | Activa y bloquea la función. El mapa se abre con M. |
| Force off | Bloquea la función. El mapa abierto se cierra. |

## Ejemplo de supervivencia

1. **Global features → Minimap / World map → Player choice**.
2. **Hostile radar → Force off** · **Non-hostile radar → Player choice** · **Nearby players → Force off**.
3. **Apply**. Se aplica al instante y conserva los archivos personales. Al quitar el bloqueo se recuperan las preferencias. Solo afecta a DWA. Los mapas externos se configuran aparte.

## Otros controles

- **Terrain mapping** · **Personal pings** · **Quest markers**. Sin mapas se detienen el registro de terreno y el radar. El seguimiento automático es independiente de las marcas privadas.
- [DRM](#dochi-world-atlas/dwa-drm-quests) — `questOffers` / `questActive` / `questReports` / `questTrackedOnly` / `questWorld` / `questMini` / `questDetails`. Bloquear los detalles oculta progreso, recompensas y acciones.
- Los perfiles nuevos permiten elegir. Las opciones antiguas desactivadas pasan a Force off. Vuelve a elegir y aplicar la política para sustituir restricciones por mapa o proveedor.

## Referencia del perfil

Tras aplicar el ejemplo, comprueba estos campos de `globalFeatures` en el perfil activo. Conserva los demás ajustes.

```json
{
  "globalFeatures": {
    "minimap": "PLAYER_CHOICE",
    "worldMap": "PLAYER_CHOICE",
    "playerRadar": "FORCE_OFF",
    "monsterRadar": "FORCE_OFF",
    "animalRadar": "PLAYER_CHOICE"
  }
}
```

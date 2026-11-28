---
title: Crea un banco y depósitos a plazo
slug: bank-editor
order: 86
description: Vincula un banco a PNJ y configura monedas, intereses, retiros y productos de depósito.
product: core-fabric
section: currency-editor
category: Bank Editor
status: Guide
version: 0.3.4
tags:
  - bank
  - currency
translationSource: en
translationMethod: assisted
---

## Guarda un banco y vincula un PNJ

1. En **Bank Editor → Bank policy** de DRM, asigna un nombre, activa el banco y fija un límite por moneda. Desactiva **Interest on basic accounts** para ofrecer almacenamiento sin intereses.
2. En **Shared currencies**, habilita las monedas que aceptas. Elige monedas DRM activas, incluidas las denominaciones personalizadas, o CobbleDollars si está disponible. Spur de Create: Numismatics es opcional en Forge 1.20.1 y NeoForge 1.21.1. Guardar la lista actualiza todos los bancos y sus oficinas.
3. Usa **Save**. Selecciona el PNJ, elige su archivo en **NPC Apply → Bank** y aplica. También puedes usar **Apply to NPC** con un objetivo en el editor. Para abrirlo desde un diálogo, añade la acción **Go Bank**, que abre el banco vinculado al PNJ que habla.
4. Como jugador, abre la ventanilla y elige una moneda. Indica el importe, revisa la cotización del servidor y confirma el depósito o retiro. Dos ventanillas de la misma política comparten el saldo de cada jugador.

![La cotización muestra el depósito del jugador y el saldo resultante.](assets/media/guides/four-mods-20261129/drm-player-bank-quote.png "DRM 0.3.2 / Fabric 26.3, interfaz en inglés. Lee Review transaction y pulsa Confirm para depositar.")

## Ajusta intereses y productos

- **Real ticks** cuenta los ticks de juego del servidor. **World ticks** sigue el tiempo del mundo, incluido dormir o adelantar la hora. Ambos relojes se detienen si el servidor está apagado o en pausa.
- En **Term deposits**, define moneda, duración y número de periodos, tasa fija, interés simple o compuesto y retiro anticipado. El jugador contrata el depósito con su saldo bancario y recupera el importe en el mismo saldo. Antes del vencimiento puede cobrar lo acumulado, perder el interés positivo o tener bloqueado el retiro.
- Usa **Relation interest** para aplicar los grupos y puntuaciones DNPC. La cuenta básica puede generar interés o perder valor. Prueba importes pequeños en dos ventanillas y el retiro anticipado antes de abrir el banco a los jugadores.

Las políticas se guardan en `config/dochi_rpg_maker/banks/definitions/`, y la lista compartida en `config/dochi_rpg_maker/banks/settings.json`. Los saldos y contratos se guardan por separado. Personaliza la ventanilla con el diseño **Bank** de **GUI Maker**. [Crea una moneda](#core-fabric/currency-editor)

![Abre Term deposits y revisa los periodos, la tasa y las condiciones de retiro anticipado.](assets/media/guides/four-mods-20261129/drm-bank-editor.mp4 "DRM 0.3.4 / NeoForge 1.21.1, interfaz en inglés. Productos integrados de Bank Editor.")

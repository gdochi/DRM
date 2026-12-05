---
title: Contactos y llamadas del Cobblephone
slug: cobblemon-phone
order: 555
description: Intercambia números, llama y configura las reglas de cada entrenador o del mundo.
product: drm-cobblemon-editor
section: trainer
category: Cobblephone
status: Guide
version: Fabric / NeoForge 0.3.3
tags:
  - cobblemon
  - cobblephone
translationSource: en
translationMethod: assisted
---

## Fabrica un Cobblephone

Usa este patrón en una mesa de trabajo. I es una pepita de hierro, C es un lingote de cobre, G es un panel de cristal y R es polvo de redstone.

```text
ICI
GRG
ICI
```

Combina cualquier Cobblephone con uno de estos tintes para cambiar su aspecto. Los contactos y el historial se guardan en el jugador y se conservan si cambia o pierde el teléfono.

| Aspecto | Tinte |
| --- | --- |
| Dochi | Marrón |
| Pikachu | Amarillo |
| Eevee | Naranja |
| Gengar | Morado |
| Snorlax | Cian |
| Charmander | Rojo |
| Squirtle | Azul claro |
| Bulbasaur | Verde lima |
| Ditto | Magenta |
| Jigglypuff | Rosa |
| Piplup | Azul |

## Intercambia números como jugador

1. Sostén el Cobblephone en la mano principal y haz clic derecho. El ID básico es `dochi_cobblemon_editor:cobblephone`. Si lo llevas contigo, también puedes usar `/cobblephone`.
2. Habla con un PNJ configurado y elige intercambiar números. Con Radical Cobblemon Trainers o entrenadores de Cobblemon, agáchate y haz clic derecho con el teléfono. El mundo puede registrar al instante o pedir una elección o una victoria.
3. Abre los contactos y selecciona a un entrenador para llamar. Cuando recibas una llamada, abre el teléfono para aceptar o rechazar. Después de 20 segundos aparece como perdida. Para una revancha, consulta el contacto y visita al entrenador.

Busca contactos o márcalos como favoritos. Selecciona una llamada perdida en el historial para devolverla. En **Settings** puedes activar o desactivar **Silent mode** y **Casual calls**. La ficha muestra los Pokémon si el entrenador permite compartir esa información.

![Abre los contactos mientras llevas un Cobblephone.](assets/media/guides/four-mods-20261129/dce-cobblephone.mp4 "DCE 0.3.2 / NeoForge 1.21.1, interfaz en inglés. Teléfono del jugador antes de añadir contactos.")

## Configura llamadas y reglas

- En **Cobblephone Editor**, define el diálogo inicial, las frases del entrenador y las respuestas. Enlaza cada respuesta a otro nodo o al final de la llamada. Guarda, asigna el archivo a las llamadas cotidianas, de revancha o de historia en el contacto y aplica.
- Al configurar un PNJ, habilita su contacto en **Cobblephone settings** e indica el nombre, el lugar de encuentro y la presentación. El servidor guarda los diálogos de llamada en JSON en `config/dochi_rpg_maker/cobble_npc/phone/`.
- Añade la acción `cobble_npc:phone_register` a la respuesta que acepta el intercambio. La respuesta guarda el número directamente. Una vez que el jugador añada el contacto, usa la acción de diálogo `cobble_npc:phone_call` para programar una llamada de historia.
- En el mundo, abre **Mods Config → Cobblephone → Trainer Phone Settings** para buscar entrenadores de RCT o Cobblemon y configurar el intercambio, la primera llamada, los retrasos, los intervalos y los horarios. Cada entrenador de Cobblemon puede anular los valores de su clase.
- Desactivar las llamadas entrantes del mundo cancela las que esperan y las que están sonando de entrenadores externos. Puedes seguir llamando a los contactos guardados. Las llamadas cotidianas requieren también el permiso del jugador.

En la misma pestaña **Cobblephone**, los administradores pueden aplicar al mundo el tema del objeto, la interfaz de DRM o un aspecto personalizado de un paquete de recursos. Los contactos de RCT siguen el ID del entrenador. Los contactos y los registros de los entrenadores propios de Cobblemon se guardan por PNJ. Para permitir llamadas durante todo el día, usa la misma hora de inicio y fin.

Los objetos usan `dochi_cobblemon_editor`. Los perfiles y acciones conservan sus identificadores `cobble_npc`. [Instala y abre DCE](#drm-cobblemon-editor/cobblemon-editor-setup)

![Trainer Phone Settings con reglas de la primera llamada y horarios.](assets/media/guides/four-mods-20261129/dce-trainer-phone-settings.png "DCE 0.3.2 / Fabric 1.21.1, interfaz en inglés. Selecciona un entrenador y ajusta los retrasos y horarios en Incoming Calls.")

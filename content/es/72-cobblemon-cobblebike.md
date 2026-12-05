---
title: Montar, instalar y ajustar Cobblebikes
slug: cobblemon-cobblebike
order: 569
description: Monta una Cobblebike, instala una en el mundo y configura rendimiento y bonificaciones de equipo.
product: drm-cobblemon-editor
section: cobblebike
category: Cobblebike
status: Guide
version: Fabric / NeoForge 0.3.3
tags:
  - cobblemon
  - cobblebike
translationSource: en
translationMethod: assisted
---

## Da tu primer paseo

Toma un kit de la pestaña **Dochi's Cobblemon Editor** de Creativo. Haz clic derecho con el kit en un lugar despejado y seco o pulsa **V**, la tecla predeterminada de **Mount Cobblebike**. V busca primero un kit en cualquiera de las manos, luego una bicicleta accesible y visible a cuatro bloques o menos y después un kit en el inventario. También puedes hacer clic derecho en una bicicleta compartida de pie. Si hay un conflicto, cambia **Mount Cobblebike** en los controles.

| Tecla predeterminada | Acción |
| --- | --- |
| W / S | Avanzar / frenar al avanzar y después retroceder |
| A / D | Girar a la izquierda o la derecha |
| Espacio | Saltar desde el suelo si el preajuste lo permite |
| Mayús izquierda | Desmontar |

Suelta las teclas para seguir por inercia. El sonido cambia con la velocidad. En Supervivencia, desplegar una bicicleta personal usa un kit. Después de desmontar, agáchate y haz clic derecho en tu bicicleta para recuperar el kit. Si se recoge automáticamente con el inventario lleno, libera un hueco para recibirlo.

![Monta una Cobblebike de Charmander y conduce en primera y tercera persona.](assets/media/guides/dce-033/cobblebike-first-ride.mp4 "DCE 0.3.3 / Minecraft 1.21.1, interfaz en inglés. Monta desde el kit y cambia de perspectiva.")

## Instala una bicicleta compartida

1. En Creativo, coloca **Cobblebike Installer** (`dochi_cobblemon_editor:cobblebike_installer`) sobre un bloque con espacio despejado y seco. Cuando aparezca el holograma cian, haz clic derecho en el instalador con la mano vacía.
2. Elige el modelo en **Place a Cobblebike → Choose a bike**. Revisa la posición y la orientación en la vista previa y pulsa **Place**. La orientación es 0° norte, 90° este, 180° sur o 270° oeste.
3. Usa **DCE Core** en la bicicleta para abrir **Cobblebike Settings**. Configura orientación, **Allow players to ride** y **Allow DNPCs to ride**, y pulsa **Apply**. Espera a que esté libre para cambiar el rumbo.
4. Axiom o la selección de bloque en Creativo copian el modelo, la orientación y los permisos. Compruébalos tras colocar la copia.

![Comprueba la posición y coloca una Cobblebike con el instalador.](assets/media/guides/dce-033/cobblebike-installer.mp4 "DCE 0.3.3 / Minecraft 1.21.1, interfaz en inglés. La bicicleta elegida aparece en el mundo.")

Una bicicleta recién instalada tiene desactivado el acceso para jugadores y DNPC. Activa y aplica el permiso correspondiente.

## Modelos y clases de fábrica

| Clase | Cobblebikes |
| --- | --- |
| Inicial / Default | Normal |
| Tier 1 / Touring | Dochi, Trail, Squirtle, Bulbasaur, Ditto, Jigglypuff |
| Tier 2 / Sport | Electric, Charmander, Gengar, Snorlax, Piplup |
| Tier 3 / Aero, Pursuit, Lunar | Rayquaza, Mewtwo, Lunala |

Compara Rayquaza para velocidad, Mewtwo para aceleración y frenado, y Lunala para desniveles y saltos mayores. La descripción del kit muestra el rendimiento base guardado en el servidor.

## Edita y asigna un preajuste

1. Abre **Cobblebike Editor** desde `/dce` o desde el selector de DRM si está instalado.
2. En **Cobblebike style**, selecciona el modelo. **New preset** crea y asigna un preajuste con el rendimiento predeterminado. **Duplicate and assign** copia y asigna el rendimiento actual y las reglas de bonificación del equipo. Para Normal, **Frame palette** ofrece seis colores.
3. En **Performance**, ajusta velocidad máxima, marcha atrás, aceleración, frenado e inercia. Configura el desnivel normal y **Run-up step height**, que se activa al alcanzar **Run-up speed**. **Hop height** controla el salto. Usa **Create speed preset** para circuitos rápidos o **Create trick preset** para saltos cortos.
4. Pulsa **Save** y espera la confirmación. Los cambios se aplican a todos los modelos que comparten el preajuste. Asigna una copia para ajustar uno solo. El servidor guarda en `config/dochi_rpg_maker/cobble_npc/cobblebike/performance.json`.

![Consulta el rendimiento inicial y los seis colores del cuadro Normal.](assets/media/guides/dce-033/cobblebike-editor.png "DCE 0.3.3 / NeoForge 1.21.1, interfaz en inglés. El preajuste inicial da 6,4 bloques/s de velocidad máxima y 0,6 bloques de desnivel normal.")

## Aplica bonificaciones de equipo

En **Abilities → Add ability**, activa una regla y define tipo, especie, habilidad, cantidad mínima y si solo cuentan los Pokémon conscientes. Por ejemplo, asigna a la Electric Cobblebike un **Top speed increase** del 10% si hay un Pokémon Eléctrico en el equipo. Otra regla puede aumentar la aceleración o el desnivel superable.

**Restore party HP** usa un objetivo (todo el equipo, Pokémon coincidentes o líder), un porcentaje de PS máximos y un intervalo. **Only while moving** requiere estar en movimiento. Guarda y compara equipos que cumplan o no la condición.

## Monta un DNPC en una bicicleta

La conducción de DNPC requiere **Dochi NPC** y **DRM** con la API de actores. Los siguientes comandos requieren permiso de operador de nivel 2. El ejemplo usa un DNPC con la etiqueta `bike_driver` y una bicicleta del mundo con la etiqueta `route_bike`. Sustituye las etiquetas y las coordenadas por las de tu mundo.

```text
/cobblebike npc world @e[tag=bike_driver,limit=1] @e[tag=route_bike,limit=1] 120 64 80
/cobblebike npc via @e[tag=bike_driver,limit=1] 135 64 80
/cobblebike npc stop @e[tag=bike_driver,limit=1]
```

Activa **Allow DNPCs to ride** en la bicicleta del mundo y usa un DNPC libre a 32 bloques o menos. Añade coordenadas al final del primer comando o usa el segundo para agregar un punto durante el recorrido. Usa hasta 16 puntos en chunks cargados, con un máximo de 128 bloques por tramo, incluido el primero. Empieza con un camino continuo en tierra. Usa el tercer comando para detener el recorrido.

## Resuelve problemas de conducción y ajustes

| Síntoma | Qué revisar |
| --- | --- |
| El kit no monta | Revisa el espacio libre, el suelo seco y los conflictos con V. |
| La bicicleta rechaza al conductor | Revisa los permisos de **Cobblebike Settings** y si ya está ocupada. |
| Fallan los saltos o desniveles altos | Revisa **Hop height**, velocidad de impulso y alturas de desnivel. |
| No se aplica la bonificación | Comprueba que has guardado, que la regla está activa y que se cumplen sus condiciones. |

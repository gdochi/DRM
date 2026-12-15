---
title: Introducción e instalación de MWENT
slug: start
order: 1500
description: Instala MWENT o consulta la documentación de MWENT clásico.
product: mwent
category: Cómo empezar
section: play
status: Guía
version: 0.1.1
audience: Jugadores / operadores de servidores
translationSource: en
translationMethod: assisted
---

## ¿Qué es MWENT?

**MWENT** es un juego de cartas táctico que utiliza Minecraft criaturas y ejércitos. Implemente cartas en tomas fijas delanteras/traseras, combine vecinos, órdenes y habilidades de líder, y administre su mano restante para ganar dos rondas. Sus estrategias de facción se inspiran en lo independiente en línea **GWENT: The Witcher Card Game**, con tarjetas originales e interacciones construidas alrededor Minecraft campos de batalla y tomas fijas.

Minigames 0.1.8 ya no incluye MWENT. Instala MWENT por separado para las partidas y los sobres. La edición anterior integrada es MWENT clásico. [MWENT clásico](#dochi-minigames/minigames-mwent)

![MWENT batalla con diez cartas de mano, filas delanteras / traseras, puntuaciones y el control de pase.](assets/media/guides/minigames-015-neo1211/mwent-battle.png "Minijuegos 0.1.5 / NeoForge 1.21.1, Inglés UI. Las puntuaciones y los marcadores redondos quedan, su mano está debajo, y las cubiertas, los cementerios y el pase redondo están a la derecha. Cada lado tiene dos filas de nueve tomas.")

## Instalación

Instala en el servidor y en el cliente la misma versión de MWENT para tu versión de Minecraft y tu cargador de mods. MWENT funciona por sí solo.

Detén el servidor y migra primero una copia. El script del código fuente `tools/migrate_world.py` requiere Python 3.12 o posterior. Usa `--game` para la raíz del juego, `--world` para la carpeta del mundo y `--out` para una ruta que aún no exista. Comprueba mesas y mazos en otra instancia antes del cambio.

> En Fabric 1.21.1, Minigames 0.1.7 junto a MWENT permitió entrar dos veces con un cobro adicional. En la prueba con 0.1.8 se bloqueó la segunda entrada antes del cobro.

> En Fabric 26.3, MWENT con DRM 0.3.5, DNPC 0.1.7 y Minigames 0.1.8 no arrancó con Loader 0.19.3 y arrancó con 0.20.1. Solo se comprobó esa combinación.

La captura de combate de Minigames 0.1.5 muestra la edición anterior integrada. [historial de cartas de MWENT clásico](#mwent/releases)

## Abrir un sobre en MWENT independiente

La mesa de la versión independiente 0.1.1 usa el ID `mwent:mwent_table`. Hay diez sobres básicos. En este ejemplo de Volkar, revela las cuatro cartas exteriores y pulsa el candado central.

![La grabación del cliente usa cartas de prueba desde el sello hasta el resultado. No verifica la entrega del servidor.](assets/media/guides/dec-20261213/pack.mp4 "MWENT 0.1.1 / Fabric 26.3 · EN. La grabación del cliente usa cartas de prueba desde el sello hasta el resultado. No verifica la entrega del servidor.")

![Elige una de las tres opciones. El resultado muestra las cuatro cartas iniciales y la elegida.](assets/media/guides/dec-20261213/pack-0.png "MWENT 0.1.1 / Fabric 26.3 · EN. Elige una de las tres opciones. El resultado muestra las cuatro cartas iniciales y la elegida.")

## Aprender jugando

1. Haga clic con el botón derecho en una tabla MWENT y seleccione **AI Battle → Learn by Playing**, o utilice Aprender jugando en la pantalla de inicio MWENT.
2. Identificar el campo de batalla, la mano, la puntuación y los marcadores redondos. Haga clic con el botón derecho en una tarjeta para inspeccionarla.
3. Practica la colocación, los turnos finales, las órdenes, los líderes, la adyacencia y el paso por acciones reales.
4. Practica una transición de ronda y mulligan, luego juega un partido completo.

Las lecciones no requieren tarjetas propias y no tienen tarifas de entrada, recompensas o límite de tiempo. Seleccione lecciones libremente. Continue Learning abre la primera lección inconclusa; las lecciones interrumpidas reanudan su estado de práctica. Anterior / Siguiente revisa las explicaciones sin rebobinar tarjetas o puntuaciones.

## Práctica de IA y partidos de jugadores

| Modo | Inicio |
| --- | --- |
| Práctica de IA | Elige un rival en la mesa y prepara tu mazo. La lista básica muestra tres por facción, 18 en total. |
| Partido de jugador | Dos jugadores se unen a la misma mesa, eligen mazos y ambos presionan Listo. El servidor revisa las barajas de cartas. |
| Espectante | Unirse a una mesa completa o un partido en ejecución para ver el campo público y anotar. Las manos ocultas y el orden de la cubierta no se revelan. |

Crea un **MWENT table** a partir de dos libros, uno de lana verde y cinco tablas: libro / lana verde / libro; tres tablas; tabla / vacía / tabla. Comenzar un partido no consume la mesa o las cartas utilizadas en el mazo.

Continuar con [cómo jugar](#mwent/how-to-play), [seis facciones](#mwent/factions) y [colecciones y barajas](#mwent/cards-decks).

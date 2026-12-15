---
title: Colecciones y construcción de cubiertas
slug: cards-decks
order: 1530
description: Depósitos en bóveda, impresiones regulares y animadas, rarezas y requisitos de cubierta.
product: mwent
category: Facciones y tarjetas
section: cards
status: Guía
version: 0.1.1
audience: Jugadores
translationSource: en
translationMethod: assisted
---

## Adquirir y almacenar tarjetas

Recoger tarjetas físicas y paquetes distribuidos por el servidor. La adquisición del mercader y del cofre depende de la configuración del servidor; los operadores pueden usar el [Guía de adquisición](#mwent/acquisition). Recibir una tarjeta es independiente de depositarla en la bóveda.

Con un cursor vacío, haga clic con el botón derecho en una pila de tarjetas en su inventario o en un cofre para depositar su cantidad. Abra la bóveda con la tecla predeterminada **V**, que puede ser rebote. Retirar las tarjetas para obtener elementos físicos de nuevo.

La construcción del mazo agrega cantidades propias en la bóveda y el inventario del jugador. Se excluyen los cofres y las cartas de otros jugadores. Añadir cartas a un mazo o usarlas en un partido no las consume. Las cartas reservadas durante la preparación o el juego no se pueden retirar de la bóveda.

## Grabados regulares y animados

Las impresiones regulares y animadas son elementos físicos separados y cuentas propias, pero comparten el mismo límite de la baraja. La animación no mejora las estadísticas de combate.

**Rarity** tiene cuatro valores: Común, Raro, Épico y Legendario. El **Bronze / Gold frame** determina el límite duplicado. No infiera ese límite solo por rareza.

## Crear un mazo

![Filtra por facción en la enciclopedia y consulta las provisiones y el límite de copias a la derecha.](assets/media/guides/mwent-standalone/collection.png "MWENT 0.1.1 / Fabric 26.3 · EN. Filtra por facción en la enciclopedia y consulta las provisiones y el límite de copias a la derecha.")

1. Abrir **My Decks → New Deck** desde la bóveda, enciclopedia o preparación de batalla.
2. Elige una facción y comprueba el líder y el límite de provisión.
3. Añadir facción o cartas neutrales, nombre de la cubierta y guardarlo.
4. Selecciona el mazo guardado antes de un partido. Corrige primero los requisitos incompletos o las copias que faltan.

Puedes combinar cartas de tu facción con cartas neutrales.

| Requisito | Cubierta completa |
| --- | --- |
| Tarjetas | 25–40 |
| Unidades | Al menos 13 |
| Disposiciones | Como máximo 150 más el bono del líder seleccionado |
| Misma tarjeta de oro | A lo sumo uno |
| Misma tarjeta de bronce | A lo sumo dos |
| Propiedad | A lo sumo la bóveda combinada y la cantidad de inventario |
| Facción | Facción elegida y neutral |

Ahorra hasta dieciséis cubiertas. Los borradores incompletos se pueden guardar, pero no pueden entrar automáticamente en una partida. El cambio de facción elimina la composición y requiere un nuevo líder; cambiar solo el líder conserva las cartas y vuelve a verificar el nuevo límite.

## Enciclopedia e inspección

La enciclopedia no concede ni consume cartas. Selecciona cartas para leer nombres, facciones, rarezas, poder, provisiones y habilidades. Haga clic derecho en la batalla para más detalles. Distinguir los valores base de los valores actuales afectados por daños o aumentos.

![Haz clic derecho en una carta de la mano para consultar sus habilidades y vuelve al combate.](assets/media/guides/mwent-standalone/inspect.mp4 "MWENT 0.1.1 / Fabric 26.3 · EN. Haz clic derecho en una carta de la mano para consultar sus habilidades y vuelve al combate.")

Puedes consultar cartas que no tengas. Comprueba sus valores y efectos actuales en el juego.

Utilice la [catálogo de especificación](#mwent/card-catalog) para los valores y habilidades de la tarjeta y el [Historial de lanzamientos](#mwent/releases) para adiciones y cambios.

## MWENT clásico · Si falta un modelo de tarjeta DNPC

Dado que 0.1.5, DNPC se leen los ajustes del modelo Gecko y se actualizan las vistas previas temporales creadas durante la carga de activos. El modelo, los recursos y las bibliotecas de representación opcionales deben estar disponibles; una entrada de catálogo no instala la integración.

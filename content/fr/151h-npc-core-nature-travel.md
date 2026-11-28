---
title: Apiculture, pêche et horaires hors chunks chargés
slug: npc-core-nature-travel
order: 1513
description: Préparez des travaux et vérifiez les horaires en arrière-plan et les trajets expérimentaux en train Create.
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

## Préparer un apiculteur ou un pêcheur

1. Ajoutez un travail à un créneau de **Schedule** et choisissez **Beekeeper** ou **Fisher**. La **Work area** doit inclure les ruches ou un plan d’eau accessible depuis la terre.
2. L’apiculteur utilise les ruches et nids ordinaires pleins. Équipez des cisailles en main principale pour les rayons ou mettez des fioles vides dans le stockage du PNJ pour le miel. La fumée d’un feu de camp est requise par défaut. Si le stockage est plein, le PNJ attend.
3. Le pêcheur a besoin d’une canne en main principale et d’une vue dégagée sur l’eau. Réglez les attentes minimale et maximale. La ligne et le bouchon s’affichent lors du lancer. Les eaux peu profondes ou obstruées peuvent exclure les trésors de la pêche normale.
4. Libérez du stockage et configurez une livraison vers un coffre au besoin. Utilisez **Save to NPC**, puis vérifiez la récolte, la récupération ou la livraison pendant le créneau. Pour ces travaux, le PNJ et sa zone doivent être chargés.

![Le menu d’apiculture propose rayon et fiole de miel.](assets/media/guides/four-mods-20261129/dnpc-beekeeper.png "DNPC 0.1.4 / NeoForge 1.21.1, interface en anglais. Choisissez la récolte dans Job settings et la zone dans Target et Area radius.")

![Horaire de pêche enregistré et attente minimale.](assets/media/guides/four-mods-20261129/dnpc-fisher.png "DNPC 0.1.4 / NeoForge 1.21.1, interface en anglais. Réglez l’attente en ticks.")

## Préparer un horaire hors chunks chargés

- **Run day cycle while chunks are unloaded** est désactivé par défaut pour chaque PNJ. Activez-le pour permettre les changements de créneau et les déplacements sur des itinéraires vérifiés. Les travaux qui modifient des blocs ou inventaires dépendent des conditions de leur zone et de l’intégration.
- **World NPC Management** affiche la dernière position et l’état d’un PNJ déchargé et permet de le mettre en pause. Si une destination est bloquée ou qu’un trajet manque, testez le trajet lorsque la zone est chargée.
- Les trains Create sont expérimentaux. Choisissez le train dans l’horaire, puis configurez le train, les gares et les itinéraires dans **Train and stations**, **Boarding route** et **Alighting route**. Vérifiez la montée et la descente avant de tester hors chunks chargés.
- La livraison de colis et les commandes Stock Ticker hors chunks chargés couvrent Forge 1.20.1, NeoForge 1.21.1 et Fabric/NeoForge 26.3. Consultez [la préparation des travaux Create](#dochi-npc-core/npc-core-create-start) pour les prérequis.

---
title: Enregistrez des modèles de Poké Ball
slug: cobblemon-pokeball-editor
order: 572
description: Modifiez le modèle lancé et l’icône d’inventaire d’une Poké Ball et enregistrez son design comme modèle.
product: drm-cobblemon-editor
section: operations
category: Poké Ball Editor
status: Guide
version: Fabric / NeoForge 0.3.3
tags:
  - cobblemon
  - pokeball
translationSource: en
translationMethod: assisted
---

## Créez et rouvrez un design

1. Ouvrez **Poké Ball Editor** depuis `/dce`. Dans **Templates**, sélectionnez une Ball de base, l’un des huit préréglages intégrés ou un design enregistré, puis cliquez sur **Open template**.
2. Retouchez la surface du modèle lancé avec le pinceau, la gomme et la pipette. Faites glisser avec le bouton droit pour tourner autour du modèle et utilisez la molette pour zoomer. Ouvrez le couvercle avec **Open Lid** pour examiner les zones masquées.
3. Utilisez **Thrown ball texture** et **Inventory and slot texture** pour choisir deux PNG distincts dans un pack de ressources. Saisissez un identifiant comme `namespace:textures/file.png`, puis vérifiez le modèle 3D et **Inventory preview**. Toute personne qui ouvre le design a besoin du même pack pour voir les textures référencées.
4. Utilisez **Save As** pour nommer un nouveau design. Rouvrez-le dans **Load** ou **Templates**, puis utilisez **Save** pour mettre le fichier à jour. Si quelqu’un a déjà enregistré des modifications, rechargez le fichier ou créez une copie avec **Save As**.

![Dochi Ball avec son couvercle ouvert et son icône d’inventaire visible.](assets/media/guides/dce-033/cobbleball-editor.png "DCE 0.3.3 / NeoForge 1.21.1, interface en anglais. L’icône d’inventaire se trouve à gauche et le modèle lancé au centre.")

![Ouvrez le préréglage Dochi Ball, faites pivoter le modèle et enregistrez un nouveau modèle.](assets/media/guides/dce-033/cobbleball-template-workflow.mp4 "Enregistrement en jeu dans DCE 0.3.3 / NeoForge 1.21.1. Choisissez Dochi Ball dans Templates, ouvrez le couvercle et enregistrez avec Save As.")

## Fichiers serveur et comportement en jeu

Le serveur enregistre les modèles JSON dans `config/dochi_rpg_maker/cobblemon/pokeball_designs/designs/`. L’enregistrement et la suppression nécessitent l’autorisation d’édition. Dans **Templates**, seuls les fichiers enregistrés peuvent être supprimés.

Les deux chargeurs en version 0.3.3 permettent d’enregistrer, d’ouvrir et de prévisualiser les modèles. Enregistrer un modèle ne crée pas d’objet, ne modifie pas les recettes et ne remplace pas l’apparence des Balls de base de Cobblemon dans l’inventaire ou au lancer. Si votre monde utilise déjà des Balls personnalisées enregistrées, conservez `config/dochi_cobblemon_editor/pokeball_items.json` lors de la mise à jour.

[Installation et outils opérateur](#drm-cobblemon-editor/cobblemon-editor-setup)

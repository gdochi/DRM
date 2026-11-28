---
title: Concevoir une Poké Ball personnalisée
slug: cobblemon-pokeball-editor
order: 572
description: Modifiez les textures de lancer et d’inventaire, enregistrez le design et inscrivez-le comme objet distinct.
product: drm-cobblemon-editor
section: operations
category: Poké Ball Editor
status: Guide
version: Fabric / NeoForge 0.3.2
tags:
  - cobblemon
  - pokeball
translationSource: en
translationMethod: assisted
---

## Créer un brouillon

1. Ouvrez **Poké Ball Editor** depuis `/dce` et choisissez une **Base ball**. Ouvrez un modèle dans **Templates** ou choisissez **Create New**.
2. Réglez séparément la texture de lancer et l’icône d’inventaire. Choisissez des textures de pack ou utilisez les couleurs et outils de peinture de l’éditeur. Comparez le modèle lancé et l’icône dans l’aperçu.
3. Utilisez **Save As** pour enregistrer le design sur le serveur et **Templates → Load** pour le rouvrir. Pour modifier l’apparence d’une Ball de base, appliquez le design avec cette Ball sélectionnée.

![L’éditeur affiche le modèle lancé, l’icône d’inventaire et la liste des modèles.](assets/media/guides/four-mods-20261129/dce-pokeball-editor.png "DCE 0.3.2 / NeoForge 1.21.1, interface en anglais. Comparez les deux textures dans l’aperçu avant l’inscription.")

## Enregistrer un objet distinct

1. Dans **Registered items**, choisissez un nouvel identifiant tel que `dochi_cobblemon_editor:harbor_ball`. **Register current design** enregistre l’apparence et la Ball de base et met l’objet en attente d’inscription.
2. En solo, redémarrez complètement Minecraft. Sur un serveur dédié, vérifiez l’inscription après redémarrage du serveur et reconnexion depuis des clients redémarrés. Ouvrez la Ball dans **Registered items**, puis vérifiez son icône et son apparence au lancer. Avant de redémarrer un serveur dédié, distribuez ses définitions de `config/dochi_cobblemon_editor/pokeball_items.json` au même chemin sur chaque client.
3. Dans **Crafting Recipe**, vous pouvez créer une recette avec ou sans forme, définir les ingrédients et la quantité produite, puis l’appliquer au monde.

[Installation et outils d’opérateur](#drm-cobblemon-editor/cobblemon-editor-setup)

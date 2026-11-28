---
title: Listes de noms et poses intégrées
slug: npc-core-names-poses
order: 1511
description: Choisissez un nom individuel, gérez les noms partagés et associez des poses aux actions et aux horaires.
product: dochi-npc-core
section: editor
category: NPC Core
status: Guide
version: 0.1.6
tags:
  - dnpc
  - animation
translationSource: en
translationMethod: assisted
---

## Choisir les noms et gérer les listes

- Sur un PNJ placé, saisissez son nom dans **Identity → Name** ou ouvrez la loupe pour choisir une langue et un nom. Enregistrez avec **Save to NPC**. **Title** est un champ distinct.
- Pour gérer les noms aléatoires des nouveaux PNJ, utilisez le noyau DNPC dans les airs, puis ouvrez **Name pools** dans les paramètres globaux. Ajoutez, retirez ou modifiez les noms de chaque langue et choisissez **Apply**. La création peut suivre une langue choisie ou celle de l’interface. Les PNJ placés gardent leur nom.
- Dans **Appearance & Model**, ouvrez un dossier dans le sélecteur de PNG locaux pour y chercher une image. Cliquez sur le chemin pour remonter d’un niveau. La géométrie et les animations GeckoLib ont leur propre sélecteur. La recherche d’espèces demande un Cobblemon compatible sous Forge 1.20.1 ou Fabric/NeoForge 1.21.1.

## Associer une pose à une action

1. Pour un PNJ humanoïde, ouvrez **Animation** et choisissez la ligne. Par exemple, ouvrez **Global default** sur la ligne d’attente et cherchez **Sit**. La recherche et le filtre de lecture affinent la liste. **Crawl**, **Lie Down**, **Hug** et trois danses sont également disponibles.
2. Utilisez **Save to NPC**, puis observez le PNJ à l’arrêt. Revenez à **Global default** pour reprendre l’affectation globale. **Use default poses** détermine si les actions sans réglage individuel suivent les poses partagées.
3. Pour utiliser une pose à une heure précise, choisissez un créneau et une activité dans **Schedule**, puis sélectionnez la pose. L’activité peut reprendre l’affectation du PNJ. Pour un modèle GeckoLib, **Animation** affiche les clips du fichier sélectionné.

Consultez [les horaires et déplacements](#dochi-npc-core/npc-core-schedules) pour ajouter et enregistrer des créneaux.

![Cherchez Sit pour Idle et vérifiez la pose assise dans l’aperçu du PNJ.](assets/media/guides/four-mods-20261129/dnpc-pose-picker.mp4 "DNPC 0.1.6 / NeoForge 1.21.1, interface en anglais. La pose Idle est sélectionnée dans le brouillon Animation.")

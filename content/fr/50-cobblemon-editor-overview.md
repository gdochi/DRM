---
title: Créer des PNJ Pokémon
slug: cobblemon-editor-overview
order: 500
description: Choisissez des entraîneurs, des magasins Pokémon, des guérisseurs ou des PNJ de démarrage.
product: drm-cobblemon-editor
category: Aperçu général
section: overview
status: Projet
version: Fabric / NeoForge 0.3.4
audience: Créateurs construisant Cobblemon PNJ et magasins
tags:
  - cobblemon
  - customnpcs
  - overview
translationSource: en
translationMethod: assisted
---

## Essayer les fonctions actuelles

En Créatif ou en tant qu’opérateur, exécutez `/dce` ou utilisez **DCE Core** (`dochi_cobblemon_editor:dce_core`) depuis son onglet créatif. DCE intègre son propre noyau. Les générateurs et objets DRM et l’association DNPC par DRM utilisent les mods correspondants.

Dans la version 0.3.4, vous pouvez définir ce que l’IA sait de son adversaire à chaque manche du combat de Dresseur. Les paramètres de l’éditeur et GUI Maker proposent huit nouveaux thèmes de textures, dont Cobblemon Style.

- [Installation actuelle](#drm-cobblemon-editor/cobblemon-editor-setup)
- [Faites apparaître des PNJ et des Pokémon avec DCE Spawner](#drm-cobblemon-editor/cobblemon-dce-spawner)
- [Roulez, placez et réglez les Cobblebikes](#drm-cobblemon-editor/cobblemon-cobblebike)
- [Contacts et appels du Cobblephone](#drm-cobblemon-editor/cobblemon-phone)
- [Enregistrez des modèles de Poké Ball](#drm-cobblemon-editor/cobblemon-pokeball-editor)
- [Remise de Pokémon et quêtes externes](#drm-cobblemon-editor/cobblemon-trainer-quests)
- [IA et règles de combat](#drm-cobblemon-editor/cobblemon-battle-rules)

Consultez [la création de badges](#drm-cobblemon-editor/cobblemon-badges) et [les présentations d’obtention](#drm-cobblemon-editor/cobblemon-badge-presentations) pour ces parcours.

![Exécutez dce dans le jeu pour ouvrir le sélecteur DCE.](assets/media/guides/four-mods-20261129/dce-standalone-menu.mp4 "DCE 0.3.2 / NeoForge 1.21.1, interface en anglais. Sélecteur intégré au noyau DCE.")

## Qu'est-ce que tu veux faire ?

| Objectif | Outil |
| --- | --- |
| Un entraîneur avec une équipe de Pokémon | **Cobblemon Editor → Trainer** |
| Un Pokémon qui se bat directement | **Cobblemon Editor → Pokemon Itself** |
| Pokémon ventes, trades et enchères | **PokéMart Editor** |
| guérison d'équipe | **Nurse Joy Editor** |
| Choisir un premier Pokémon | **Starter Selector Editor** |
| Une entrée avant une bataille | **Battle Presentation Maker** |

Cliquez avec le bouton droit de la souris sur l'air avec le noyau DRM et choisissez un outil sous **Add-on**. Créez des PNJ avec DNPC ou CustomNPCs.

![Rédacteur en chef pour l’équipe Pokémon du formateur.](assets/media/guides/cobble-029-neo1211/cobble-party.png "Choisissez des espèces et des niveaux, configurez la bataille, puis appliquez-la à un PNJ. Version 0.2.9 / NeoForge 1.21.1, interface utilisateur en anglais.")

## Commencez avec un seul entraîneur

Suivez [installation et la première bataille ](#drm-cobblemon-editor/cobblemon-editor-setup). Donnez au formateur un Pokémon, sauvegardez, appliquez à un PNJ et parlez les deux mains vides.

Ensuite, choisissez [équipes et rondes](#drm-cobblemon-editor/cobblemon-trainer-editor), [AI et mécanique](#drm-cobblemon-editor/cobblemon-trainer-ai-party-items) et [règles de combat](#drm-cobblemon-editor/cobblemon-battle-rules).

## Ajoutez du dialogue et des récompenses

Ajoutez un message d'accueil avant la bataille ou donnez des récompenses après le dialogue après la bataille. Voir [conditions et actions ultérieures](#drm-cobblemon-editor/cobblemon-conditions-rewards-pokemon).

Réglez la disponibilité et les périodes d'attente en [rencontres et rematches](#drm-cobblemon-editor/cobblemon-encounters-rematches).

## Plusieurs rôles sur un PNJ

L'interaction à la main vide peut ouvrir le dialogue ou une boutique en premier. Utilisez une action **go_battle** dans le dialogue pour commencer sa bataille. **Shift+right-click** accède aux rôles dédiés lorsqu'un autre rôle appliqué prend l'interaction normale.

L'utilisation de PNJ séparés pour vos premiers rôles rend l'interaction plus facile à suivre.

## Environnements et installation

Installez **DCE** et **Cobblemon** pour le même chargeur sous **Minecraft 1.21.1 / Java 21**. Sous Fabric, installez la Fabric API requise et utilisez Mod Menu pour ouvrir les paramètres. Sous NeoForge, utilisez la liste de mods intégrée. En multijoueur, utilisez le même chargeur et les mêmes mods sur le serveur et les clients.

[Installation actuelle](#drm-cobblemon-editor/cobblemon-editor-setup)

---
title: Créer des rencontres dans l’herbe avec DCE Spawner
slug: cobblemon-dce-spawner
order: 568
description: Configurez les Pokémon sauvages, les dresseurs cachés, les scènes et les présentations du DCE Spawner.
product: drm-cobblemon-editor
section: operations
category: DCE Spawner
status: Guide
version: Fabric / NeoForge 0.3.2
tags:
  - cobblemon
  - spawner
translationSource: en
translationMethod: assisted
---

## Faire apparaître des Pokémon sauvages dans l’herbe

![Ouvrez un générateur DCE posé et passez à Encounters.](assets/media/guides/four-mods-20261129/dce-spawner-encounter.mp4 "DCE 0.3.2 / NeoForge 1.21.1, interface en anglais. Définissez le type avec Encounter mode.")

1. Posez un **DCE Spawner** du mode Créatif. Son ID est `cobble_npc_core:npc_spawner`. Tenez le noyau DCE et faites un clic droit sur le bloc pour l’éditer.
2. Dans **Encounters**, choisissez **Wild Pokémon**. Saisissez deux coins ou délimitez la zone dans le monde. Les deux blocs d’angle sont inclus. Prévoyez de l’herbe courte ou haute.
3. Définissez l’espèce, les niveaux, le poids et la probabilité par pas. Dans **Spawn**, vérifiez le délai et la limite d’apparitions simultanées.
4. Enregistrez, prenez une équipe prête à combattre et marchez entre les blocs d’herbe de la zone. Un Pokémon apparaît dans l’herbe proche. Vérifiez son nom, son niveau et ses PV dans l’interface de combat.

![Marchez dans l’herbe préparée pour affronter un Lixy sauvage.](assets/media/guides/four-mods-20261129/dce-wild-encounter.mp4 "DCE 0.3.2 / Fabric 1.21.1, interface en anglais. Entrée réelle dans la zone configurée et début du combat.")

![Barre de PV du Lixy sauvage après avoir reçu un coup.](assets/media/guides/four-mods-20261129/dce-wild-hud.png "DCE 0.3.2 / Fabric 1.21.1, vérification en jeu. Les PV de l’adversaire en haut à droite affichent 99 % après l’attaque.")

## Ajouter un dresseur caché et une introduction

- Pour **Hidden Trainer**, enregistrez un fichier du [Battle Scheduler](#drm-cobblemon-editor/cobblemon-battle-scheduler) avec le déclencheur **Command**, puis choisissez-le dans **Encounters**. Le dresseur apparaît dans un espace libre proche avec l’acteur, l’équipe et les réglages de revanche du fichier.
- Configurez **Battle Presentation** et **Intro Scene**. La scène se joue d’abord, puis la présentation et enfin le combat. Un dresseur caché peut hériter de chaque réglage du planificateur. Un Pokémon sauvage peut suivre la règle de son espèce.
- Si vous masquez le bloc dans **Effects**, un éditeur autorisé tenant le noyau voit son contour cyan. Les générateurs DRM existants se modifient avec DRM.

Les réglages sont dans `data/dce_spawner_encounters/<namespace>/<dimension>/<x>_<y>_<z>.json` dans le monde. Après avoir modifié le fichier sur le serveur, rechargez le chunk du générateur.

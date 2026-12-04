---
title: Installer et faire votre première bataille
slug: cobblemon-editor-setup
order: 510
description: Donnez un PNJ Pokémon et commencez une bataille avec le joueur.
product: drm-cobblemon-editor
category: Configuration
section: setup
status: Projet
version: Fabric / NeoForge 0.3.3
audience: Opérateurs de serveur et créateurs débutants
tags:
  - setup
  - fabric
  - npc
translationSource: en
translationMethod: assisted
---

## Installer et ouvrir DCE 0.3.3 en autonome

Installez **DCE** et **Cobblemon** pour le même chargeur sous **Minecraft 1.21.1 / Java 21**. Sous Fabric, installez la Fabric API requise et utilisez Mod Menu pour ouvrir les paramètres. Sous NeoForge, utilisez la liste de mods intégrée. En multijoueur, utilisez le même chargeur et les mêmes mods sur le serveur et les clients.

En Créatif ou en tant qu’opérateur, exécutez `/dce` ou utilisez **DCE Core** (`dochi_cobblemon_editor:dce_core`) depuis son onglet créatif. DCE intègre son propre noyau. Les générateurs et objets DRM et l’association DNPC par DRM utilisent les mods correspondants.

Pour modifier un dresseur intégré à Cobblemon, faites un clic droit avec DCE Core ou utilisez `/dce editor <target>`. DRM Core fonctionne également s’il est installé. Utilisez **Apply** dans la barre pour appliquer l’équipe et les règles, puis testez. L’exercice ci-dessous utilise DRM avec DNPC.

**Après la mise à jour vers 0.3.3**, ouvrez les générateurs existants et vérifiez leur cible et leur méthode. Les kits et l’installateur Cobblebike se trouvent dans l’onglet Créatif. Ouvrez l’éditeur depuis `/dce` pour régler la conduite.

[Faites apparaître des PNJ et des Pokémon avec DCE Spawner](#drm-cobblemon-editor/cobblemon-dce-spawner) · [Roulez, placez et réglez les Cobblebikes](#drm-cobblemon-editor/cobblemon-cobblebike)

![Exécutez dce dans le jeu pour ouvrir le sélecteur DCE.](assets/media/guides/four-mods-20261129/dce-standalone-menu.mp4 "DCE 0.3.2 / NeoForge 1.21.1, interface en anglais. Sélecteur intégré au noyau DCE.")

## Faites le premier entraîneur

1. Placez un PNJ. Commencez par [ DNPC ](#dochi-npc-core/npc-core-setup) si vous en avez besoin.
2. Utilisez le DCE Core dans les airs, puis choisissez **Trainer Editor** dans le sélecteur.
3. Commencez à partir de l'équipe initiale ou utilisez **Create New**. Sous **Battle Config → General**, activez **Trainer Battle** et choisissez **Battle type → vs Trainer**.
4. Choisissez un Pokémon et son niveau sous **Pokemon Party**.
5. Utilisez **Singles** et le déclencheur **Interaction**.
6. **Save As** `custom/first_trainer.json`.
7. Cliquez avec le bouton droit sur le PNJ avec le noyau DRM et choisissez **vs Trainer → votre fichier → Appliquer vs Trainer **. Vérifiez le nom sous **APPLIED JSON** à droite.
8. Mettez un Pokémon prêt au combat dans votre propre équipe, videz les deux mains et parlez au PNJ.

![Réglages généraux pour un premier entraîneur.](assets/media/guides/cobble-029-neo1211/cobble-config.png "Vérifiez le type de combat et le type de combat sous Battle Config → Général. Name source choisit le nom du profil ou le nom du PNJ appliqué.")

![Fichier formateur attaché avec succès en NPC Apply.](assets/media/guides/cobble-029-neo1211-flow/cobble-trainer-applied.png "Cobblemon Éditeur 0.2.9, DRM 0.3.1 et DNPC 0.1.3 / NeoForge 1.21.1. En appliquant custom/guide_trainer.json placé guide_trainer sous vs Trainer à droite. Enregistrer un document et lier un PNJ sont des étapes distinctes.")

## Combattre le Pokémon lui-même

Choisissez **Battle type → vs Cobblemon**, puis définissez l’espèce, l’apparence et le niveau. Enregistre sous un autre nom et applique par **vs Cobblemon ** dans NPC Apply. Ce type de Pokémon lui-même utilise un Pokémon par tour.

## Les changements ont-ils besoin d'une autre application?

La modification de Pokémon, des niveaux ou d'autres contenus dans le même fichier avec **Save** met à jour l'interaction suivante. Appliquer à nouveau après avoir changé le nom du fichier ou le rôle PNJ.

Utilisez `/drm reload` après avoir modifié les fichiers en dehors du jeu.

## Si la bataille ne s'ouvre pas

| Problème | Vérifier |
| --- | --- |
| Éditeur manquant | Installez DCE et Cobblemon pour le même chargeur, puis essayez /dce |
| Le PNJ ne fait rien | Entraîneur activé, fichier enregistré appliqué et les deux mains vides |
| Dialogue/ouverture de la boutique en premier | Connectez son dialogue avec go_battle ou utilisez un autre PNJ |
| Erreur joueur-équipe | Un Pokémon prêt au combat est dans votre équipe |

Poursuivez avec [équipes, rondes et récompenses](#drm-cobblemon-editor/cobblemon-trainer-editor).

## Voir le début du combat
![Choisir le combat dans le dialogue appliqué, voir l'entrée et rejoindre le vrai combat.](assets/media/guides/runtime-videos-20261106/trainer-battle-start.mp4 "Cobblemon Editor 0.2.9 · DRM 0.3.1 · DNPC 0.1.3 · Cobblemon 1.8.4 / NeoForge 1.21.1, anglais. Exemple préparé : dialogue → go_battle → présentation → combat.")

Après le premier combat, ajoutez un objectif d'arène avec les [récompenses de badges](#drm-cobblemon-editor/cobblemon-badges).

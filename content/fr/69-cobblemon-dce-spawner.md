---
title: Faire apparaître des PNJ et des Pokémon avec DCE Spawner
slug: cobblemon-dce-spawner
order: 568
description: Utilisez des modèles DNPC ou des Pokémon sauvages et configurez les combats dans l’herbe avec DCE 0.3.3.
product: drm-cobblemon-editor
section: world-tools
category: DCE Spawner
status: Guide
version: Fabric / NeoForge 0.3.3
tags:
  - cobblemon
  - spawner
translationSource: en
translationMethod: assisted
---

## Placez le générateur et choisissez un mode

1. Placez un **DCE Spawner** (`cobble_npc_core:npc_spawner`) depuis l’onglet Créatif. Avec les droits d’édition, faites un clic droit en tenant **DCE Core**.
2. Choisissez **Spawn Target** et vérifiez **Spawn Method**. Le premier onglet dépend de la combinaison.
3. Réglez la source et le déclencheur, activez **Spawner enabled**, puis cliquez sur **Save Spawner**. Le monde conserve les réglages précédents jusqu’à l’enregistrement.

| Objectif | Spawn Target | Spawn Method | Onglet |
| --- | --- | --- | --- |
| Placer un marchand, un entraîneur ou un autre PNJ enregistré | NPC | Regular Spawn | NPC Sources |
| Faire apparaître des Pokémon sauvages dans le monde | Pokémon | Regular Spawn | Pokémon Sources |
| Déclencher un combat en marchant dans l’herbe | Pokémon | Grass Encounter | Wild Pokémon Setup |

![Passez des PNJ à l’apparition ordinaire de Pokémon puis aux rencontres dans l’herbe en 0.3.3.](assets/media/guides/dce-033/spawner-modes.mp4 "DCE 0.3.3 / NeoForge 1.21.1, interface anglaise. Saisissez Lixy et repérez les champs de zone et de chance de rencontre.")

## Faites apparaître un modèle DNPC enregistré

Enregistrez le PNJ comme modèle dans DNPC. Pour un entraîneur, liez son équipe, les règles et sa présentation avant d’enregistrer. Sous **NPC → Regular Spawn → NPC Sources**, sélectionnez **Add NPC Source**, recherchez son nom et choisissez l’entrée **DNPC Template**. La liste peut aussi proposer les PNJ DCE enregistrés et les Soul Stones remplies.

Sélectionnez une entrée assignée pour modifier son poids. Un poids élevé augmente sa part dans les tirages. Sous **Spawn**, réglez le déclencheur et la position. Pour tester **When target enters**, sortez du rayon puis revenez. L’entraîneur utilise les règles et la présentation liées.

## Faites apparaître des Pokémon dans le monde

Sous **Pokémon → Regular Spawn → Pokémon Sources**, indiquez l’espèce, les niveaux minimum et maximum et le poids. Utilisez le sélecteur ou un ID installé comme `cobblemon:shinx`. Les niveaux vont de 1 à 100 et les poids de 1 à 1000. Laissez les lignes inutilisées vides. Des poids de 3 et 1 donnent un rapport de 3:1 entre Lixy et Roucool. Les Pokémon apparaissent dans le monde sans lancer automatiquement un combat.

Testez sur terrain plat avec **Wave size** et **Max active** à 1. Enregistrez, déclenchez le générateur et vérifiez l’espèce et le niveau.

| Réglage | Fonction |
| --- | --- |
| Mode | Continu, cible proche, entrée dans la zone ou impulsion de redstone |
| Cooldown / Max active / Wave size | Intervalle en ticks, maximum simultané et nombre par activation |
| Target radius | Distance de détection des cibles |
| Offset X/Y/Z / Random radius | Position relative au bloc et rayon aléatoire autour de ce point |
| Conditions / Effects | Conditions de la cible, visibilité et effets d’apparition |

## Déclenchez un combat sauvage dans l’herbe

1. Sous **Pokémon → Grass Encounter → Wild Pokémon Setup**, saisissez X/Y/Z sous **First corner** et **Second corner**, ou choisissez **Select area in world**. Les deux blocs des coins sont inclus et doivent se situer à 32 blocs du générateur au plus sur chaque axe. Incluez la hauteur de l’herbe.
2. Indiquez espèces, niveaux et poids. **Encounter chance per step (%)** accepte 1–100. Testez à 100 et réduisez ensuite. La chance déclenche la rencontre, puis les poids déterminent l’espèce.
3. Dans **Timing**, réglez le délai et le maximum d’apparitions simultanées. Avec **Pre-battle scene** et **Battle presentation**, l’ordre est scène, présentation et combat.
4. Sélectionnez **Save Spawner**. En Survie, prenez une équipe prête au combat et marchez entre les blocs d’herbe. Vérifiez le nom, le niveau et les PV de l’adversaire.

![Traversez l’herbe préparée pour combattre un Lixy sauvage.](assets/media/guides/four-mods-20261129/dce-wild-encounter.mp4 "Combat filmé dans DCE 0.3.2 / Fabric 1.21.1, interface anglaise.")

![Vérifiez les PV de Lixy après une attaque.](assets/media/guides/four-mods-20261129/dce-wild-hud.png "DCE 0.3.2 / Fabric 1.21.1. Le nom, le niveau et les PV apparaissent en haut à droite.")

Dans le sélecteur du monde, faites un clic droit pour le coin A, puis un autre pour B. Choisissez **Apply** ou appuyez sur Entrée pour remplir les six coordonnées.

## Entraîneurs cachés et anciens mondes

Un générateur enregistré en 0.3.2 s’ouvre avec le mode **Hidden Trainer (Legacy)** en 0.3.3. Sous **Trainer Encounter Setup**, choisissez un fichier **Command** actif du [Battle Scheduler](#drm-cobblemon-editor/cobblemon-battle-scheduler), avec un acteur et un profil valides dans la même dimension. Gardez ce mode pour conserver le comportement du bloc. Pour un nouvel entraîneur, utilisez **NPC → Regular Spawn** et les conditions de rencontre de l’entraîneur.

Noyau en main, repérez au contour cyan un générateur masqué dans **Effects**. Pour l’ancien bloc, consultez [Générateurs et clones DRM](#drm-cobblemon-editor/cobblemon-clone-library-spawner). Les sources Pokémon et rencontres sont enregistrées dans `data/dce_spawner_encounters/<namespace>/<dimension>/<x>_<y>_<z>.json`. Rechargez le chunk après avoir modifié directement le fichier.

## Résolvez les problèmes d’apparition et de combat

| Symptôme | Vérification |
| --- | --- |
| Le modèle DNPC est absent | Vérifiez l’installation de DNPC et la présence du modèle sur le serveur. Rouvrez le générateur. |
| L’ancien mode reste actif | Cliquez sur **Save Spawner** et vérifiez la confirmation et **Spawner enabled**. |
| L’herbe ne déclenche pas de combat | Vérifiez le mode Survie, l’équipe, la hauteur de la zone, le délai et la chance par pas. |
| Les apparitions ordinaires s’arrêtent | Vérifiez la redstone, les conditions, **Max active** et l’espace au point d’apparition. |

---
title: Faire apparaître des PNJ et des Pokémon avec DCE Spawner
slug: cobblemon-dce-spawner
order: 568
description: Faites apparaître des dresseurs, réglez les déclencheurs et gérez les PNJ actifs. Configurez les apparitions de Pokémon et les combats sauvages dans l’herbe.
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
3. Après avoir réglé le mode ou le déclencheur, vérifiez **Spawner enabled** et cliquez sur **Save Spawner**. L’ajout et le retrait d’une source PNJ ainsi que **Save Weight** s’appliquent immédiatement sur le serveur.

| Objectif | Spawn Target | Spawn Method | Onglet |
| --- | --- | --- | --- |
| Placer un marchand, un entraîneur ou un autre PNJ enregistré | NPC | Regular Spawn | NPC Sources |
| Faire apparaître des Pokémon sauvages dans le monde | Pokémon | Regular Spawn | Pokémon Sources |
| Déclencher un combat en marchant dans l’herbe | Pokémon | Grass Encounter | Wild Pokémon Setup |

![Passez des PNJ à l’apparition ordinaire de Pokémon puis aux rencontres dans l’herbe en 0.3.3.](assets/media/guides/dce-033/spawner-modes.mp4 "DCE 0.3.3 / NeoForge 1.21.1, interface anglaise. Saisissez Lixy et repérez les champs de zone et de chance de rencontre.")

## Faites apparaître votre premier dresseur

1. Créez un DNPC et activez **Trainer Battle** dans **Trainer Editor** de DCE. Configurez une équipe **vs Trainer**, choisissez **Interaction**, puis validez avec **Apply** sur le PNJ. Associez une présentation selon vos besoins. Interagissez avec le PNJ d’origine à mains vides pour vérifier les réglages. [Configurer un premier dresseur](#drm-cobblemon-editor/cobblemon-editor-setup)
2. Rouvrez le même PNJ dans l’éditeur DNPC et utilisez **Save to NPC → Save As** pour enregistrer le modèle `route_trainer`. Appliquez les changements d’apparence ou d’équipe au PNJ d’origine avant de réenregistrer son modèle. [Enregistrer un modèle DNPC](#dochi-npc-core/npc-core-templates)
3. Sur le générateur, ouvrez **NPC → Regular Spawn → Spawn**. Pour un essai près d’un chemin, choisissez **While target is nearby** et réglez **Target radius** sur 8, **Max active** sur 1 et **Cooldown (ticks)** sur 200. Utilisez **Offset X/Y/Z** pour poser les pieds du dresseur sur un sol plat, réglez **Random radius** sur 0, puis cliquez sur **Save Spawner**.
4. Dans **NPC Sources → Add NPC Source**, recherchez le modèle puis ajoutez l’entrée **DNPC Template**. La même liste peut contenir les **Saved NPC** de DCE et les **Filled Soul Stone**. L’ajout d’une source active le générateur.
5. En Survie, entrez dans le rayon avec une équipe prête à combattre. Lorsque le dresseur apparaît, interagissez à mains vides pour démarrer le combat. Le déclenchement de l’apparition et celui du combat se règlent séparément.

![Ajoutez un modèle de dresseur, faites apparaître le PNJ et gérez-le dans le monde.](assets/media/guides/dce-033/spawner-trainer-workflow.mp4 "Enregistrement en jeu dans DCE 0.3.3 / NeoForge 1.21.1. Ajoutez le modèle, déclenchez l’apparition en Survie, enregistrez le poids, activez Remove when inactive et désactivez le générateur pour retirer le PNJ.")

![Sélection de route_trainer dans le sélecteur de modèles DNPC.](assets/media/guides/dce-033/spawner-trainer-template.png "DCE 0.3.3 / NeoForge 1.21.1, interface en anglais. Recherchez le modèle de dresseur enregistré et ajoutez-le au générateur.")

![Trail Trainer apparaît près du chemin.](assets/media/guides/dce-033/spawner-trainer-world.png "DCE 0.3.3 / NeoForge 1.21.1. Le dresseur apparaît lorsque le joueur en Survie entre dans le rayon de déclenchement.")

## Réglez les déclencheurs et gérez les dresseurs apparus

| Déclencheur sous **Spawn** | Quand les dresseurs apparaissent |
| --- | --- |
| **Continuous** | Remplace un PNJ à la fois lorsqu’une place se libère, selon le délai. Activez **Require target** pour exiger également un joueur admissible dans le rayon. |
| **While target is nearby** | Remplace un PNJ à la fois tant qu’un joueur admissible reste dans le rayon. |
| **When target enters** | Tente de faire apparaître jusqu’à **Wave size** PNJ lorsque le premier joueur admissible entre dans la zone. Un aller-retour ne déclenche pas une autre vague tant qu’un autre joueur admissible reste dans la zone. |
| **On redstone pulse** | Tente de faire apparaître jusqu’à **Wave size** PNJ à chaque passage du signal de redstone de l’état éteint à l’état allumé. Un levier laissé en position allumée ne déclenche qu’une vague. |

- Utilisez **Conditions → Use conditions** pour filtrer les joueurs. Les joueurs en Créatif ou en Spectateur ne comptent pas. **Max active** limite le nombre de PNJ présents simultanément dans chaque mode.
- Pour mélanger plusieurs dresseurs, définissez le **Weight** de chaque ligne sous **NPC Sources**, puis cliquez sur **Save Weight**. Deux poids de 300 et 100 donnent un rapport de 3:1. La modification s’applique aux prochaines apparitions. Utilisez **Remove NPC** pour retirer une source. **Remove All** apparaît lorsque deux sources ou plus sont affectées.
- Consultez **Active spawns** et **Last state** pour voir le nombre actuel et le dernier résultat. Pour arrêter les nouvelles apparitions, désactivez **Spawner enabled** et enregistrez. Pour retirer les PNJ déjà apparus, activez **Remove when inactive** ou utilisez **Remove All** pour vider aussi la liste des sources. Le mode par impulsion ne propose pas **Remove when inactive**. Si un dresseur est réservé par un combat, réessayez après la fin du combat.

![Vérifiez le dresseur actif et enregistrez le poids de la source.](assets/media/guides/dce-033/spawner-trainer-management.png "DCE 0.3.3 / NeoForge 1.21.1, interface en anglais. Active spawns affiche 1 quand le poids est enregistré à 300.")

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
| Le dresseur apparaît, mais le combat ne démarre pas | Vérifiez que vous avez appliqué **Trainer Battle** et **Interaction** sur le PNJ d’origine avant d’enregistrer le modèle. Amenez une équipe prête à combattre et interagissez à mains vides avec le PNJ apparu. |

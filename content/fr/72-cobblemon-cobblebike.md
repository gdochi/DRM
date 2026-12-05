---
title: Rouler, placer et régler les Cobblebikes
slug: cobblemon-cobblebike
order: 569
description: Roulez en Cobblebike, installez-en un dans le monde et réglez ses performances et bonus d’équipe.
product: drm-cobblemon-editor
section: cobblebike
category: Cobblebike
status: Guide
version: Fabric / NeoForge 0.3.3
tags:
  - cobblemon
  - cobblebike
translationSource: en
translationMethod: assisted
---

## Faites votre premier trajet

Prenez un kit dans l’onglet Créatif **Dochi's Cobblemon Editor**. Faites un clic droit avec le kit sur un emplacement dégagé et sec, ou appuyez sur **V**, la touche par défaut de **Mount Cobblebike**. V cherche d’abord un kit dans une main, puis un vélo accessible et visible à quatre blocs ou moins, puis un kit dans l’inventaire. Vous pouvez aussi faire un clic droit sur un vélo partagé en restant debout. En cas de conflit, modifiez **Mount Cobblebike** dans les commandes.

| Touche par défaut | Action |
| --- | --- |
| W / S | Avancer / freiner en avançant, puis reculer |
| A / D | Tourner à gauche ou à droite |
| Espace | Sauter au sol si le préréglage le permet |
| Maj gauche | Descendre |

Relâchez les commandes pour rouler en roue libre. Le son varie avec la vitesse. En Survie, déployer un vélo personnel utilise un kit. Après être descendu, accroupissez-vous et faites un clic droit sur votre vélo pour récupérer le kit. S’il est rappelé automatiquement alors que l’inventaire est plein, libérez une case pour le recevoir.

![Montez sur un Cobblebike Salamèche et roulez à la première et à la troisième personne.](assets/media/guides/dce-033/cobblebike-first-ride.mp4 "DCE 0.3.3 / Minecraft 1.21.1, interface anglaise. Montez depuis le kit et changez de caméra.")

## Installez un vélo partagé

1. En Créatif, placez **Cobblebike Installer** (`dochi_cobblemon_editor:cobblebike_installer`) sur un bloc dans un emplacement dégagé et sec. Lorsque l’hologramme cyan apparaît, faites un clic droit sur l’installateur à main vide.
2. Choisissez le modèle sous **Place a Cobblebike → Choose a bike**. Vérifiez la position et la direction dans l’aperçu puis cliquez sur **Place**. Les angles 0°, 90°, 180° et 270° correspondent au nord, à l’est, au sud et à l’ouest.
3. Utilisez **DCE Core** sur le vélo pour ouvrir **Cobblebike Settings**. Réglez la direction, **Allow players to ride** et **Allow DNPCs to ride**, puis cliquez sur **Apply**. Attendez que le vélo soit libre pour modifier son orientation.
4. Une copie via Axiom ou la sélection de bloc en Créatif conserve le modèle, la direction et les droits. Vérifiez-les après avoir placé la copie.

![Vérifiez la position et placez le Cobblebike avec l’installateur.](assets/media/guides/dce-033/cobblebike-installer.mp4 "DCE 0.3.3 / Minecraft 1.21.1, interface anglaise. Le vélo choisi apparaît dans le monde.")

Un vélo fraîchement installé est fermé aux joueurs et aux DNPC. Activez et appliquez le droit voulu avant de le partager.

## Modèles et classes d’usine

| Classe | Cobblebikes |
| --- | --- |
| Débutant / Default | Normal |
| Tier 1 / Touring | Dochi, Trail, Carapuce, Bulbizarre, Métamorph, Rondoudou |
| Tier 2 / Sport | Electric, Salamèche, Ectoplasma, Ronflex, Tiplouf |
| Tier 3 / Aero, Pursuit, Lunar | Rayquaza, Mewtwo, Lunala |

Comparez Rayquaza pour sa vitesse, Mewtwo pour son accélération et son freinage, et Lunala pour les marches et sauts plus hauts. L’infobulle du kit affiche les performances de base enregistrées sur le serveur.

## Modifiez et attribuez un préréglage

1. Ouvrez **Cobblebike Editor** depuis `/dce` ou depuis le sélecteur DRM si celui-ci est installé.
2. Dans **Cobblebike style**, choisissez le modèle. **New preset** crée et attribue un préréglage aux performances par défaut. **Duplicate and assign** copie et attribue les performances actuelles et les règles de bonus d’équipe. Pour Normal, **Frame palette** propose six couleurs.
3. Sous **Performance**, ajustez vitesse, marche arrière, accélération, freinage et perte de vitesse en roue libre. Réglez la hauteur de marche normale et **Run-up step height**, active à partir de **Run-up speed**. **Hop height** règle le saut. Partez de **Create speed preset** pour une piste rapide ou **Create trick preset** pour des sauts courts.
4. Cliquez sur **Save** et vérifiez la confirmation. Les modèles qui partagent le préréglage reçoivent les changements. Attribuez une copie pour régler un seul modèle. Le serveur enregistre dans `config/dochi_rpg_maker/cobble_npc/cobblebike/performance.json`.

![Consultez les performances par défaut et les six couleurs du cadre Normal.](assets/media/guides/dce-033/cobblebike-editor.png "DCE 0.3.3 / NeoForge 1.21.1, interface anglaise. Le préréglage Default donne 6,4 blocs/s et une hauteur de marche normale de 0,6 bloc.")

## Appliquez des bonus d’équipe

Sous **Abilities → Add ability**, activez une règle et réglez type, espèce, talent, nombre minimum et si seuls les Pokémon conscients comptent. Par exemple, appliquez **Top speed increase** de 10 % à l’Electric Cobblebike si l’équipe contient un Pokémon Électrik. Une autre règle peut bonifier l’accélération ou la hauteur de marche.

**Restore party HP** utilise une cible (équipe entière, Pokémon correspondants ou premier Pokémon), un pourcentage des PV maximum et un intervalle. **Only while moving** exige que le vélo roule. Enregistrez et comparez deux équipes avec et sans la condition.

## Faites monter un DNPC sur un vélo

La conduite par un DNPC requiert **Dochi NPC** et **DRM** avec l’API d’acteurs. Les commandes suivantes nécessitent une permission d’opérateur de niveau 2. L’exemple utilise un DNPC portant le tag `bike_driver` et un vélo du monde portant le tag `route_bike`. Remplacez les tags et les coordonnées par ceux de votre monde.

```text
/cobblebike npc world @e[tag=bike_driver,limit=1] @e[tag=route_bike,limit=1] 120 64 80
/cobblebike npc via @e[tag=bike_driver,limit=1] 135 64 80
/cobblebike npc stop @e[tag=bike_driver,limit=1]
```

Activez **Allow DNPCs to ride** sur le vélo du monde et choisissez un DNPC libre à 32 blocs ou moins. Ajoutez des coordonnées à la fin de la première commande ou utilisez la deuxième pour ajouter une étape pendant le trajet. Utilisez jusqu’à 16 points dans des chunks chargés. Chaque segment, y compris le premier, peut mesurer jusqu’à 128 blocs. Commencez sur un trajet continu au sol. Utilisez la troisième commande pour interrompre le trajet.

## Résolvez les problèmes de conduite et de réglages

| Symptôme | Vérification |
| --- | --- |
| Le kit ne permet pas de monter | Vérifiez le sol sec, l’espace libre et les conflits de touche avec V. |
| Le vélo refuse le cycliste | Vérifiez les droits dans **Cobblebike Settings** et si le vélo est occupé. |
| Les sauts ou les marches hautes échouent | Vérifiez **Hop height**, la vitesse d’élan et les hauteurs de marche. |
| Le bonus ne s’applique pas | Vérifiez l’enregistrement, l’activation de la règle et ses conditions. |

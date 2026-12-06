---
title: Configurer le tir à deux armes
slug: warfare-dual-wield
order: 366
description: Équipez deux pistolets TaCZ et vérifiez le tir et les rechargements indépendants.
product: dochi-warfare
category: Intégration des armes
section: integrations
status: Published
version: 0.3.4
translationSource: en
translationMethod: assisted
---

Dans DW 0.3.4, **Double-Handed** permet à un PNJ d’utiliser deux pistolets TaCZ compatibles. Ce mode est disponible sur Forge 1.20.1, NeoForge 1.21.1 et Fabric 1.21.1. Préparez un PNJ DNPC ou CustomNPCs et suivez [l’installation selon le chargeur](#dochi-warfare/warfare-setup).

## 1. Équiper la main droite et la main gauche

1. Ouvrez le PNJ avec **DW Npc Core** et activez **Gun → Double-Handed**. Laissez **Shared Set** désactivé pour régler les mains séparément.
2. Dans **R-Hand → Current**, ouvrez **Search Gun** avec la loupe et choisissez un pistolet TaCZ. Répétez dans **L-Hand → Current**. **TaCZ Catalog** affiche les armes installées et **Player Inv** votre inventaire. Cherchez par nom ou identifiant, cliquez sur l’icône puis sur **Select**.
3. Vérifiez les deux armes dans l’aperçu du PNJ et cliquez sur **Save** dans la barre d’outils.

![Le bouton de tir à deux armes et l’aperçu du PNJ dans Gun](assets/media/guides/dw-034-dual-wield/gun-controls.png "Forge 1.20.1 / première compilation de DW 0.3.4. Vérifiez que Double-Handed est activé dans Gun.")

![Sélection du Glock 17 dans l’inventaire pour la main gauche](assets/media/guides/dw-034-dual-wield/search-gun.mp4 "Forge 1.20.1 / première compilation de DW 0.3.4. Dans l’éditeur actuel, ouvrez le sélecteur via Search Gun sur L-Hand.")

![Glock 17 sélectionné dans Player Inv avec le bouton Select disponible](assets/media/guides/dw-034-dual-wield/offhand-inventory.png "Choisissez Player Inv, recherchez le nom, cliquez sur l’icône de l’arme puis sur Select.")

## 2. Régler les mains et les préréglages par paire

- **Current** — Modifie l’arme et les dégâts de la main sélectionnée.
- **Assigned** — Utilise un préréglage précis. Sélectionnez-le puis cliquez sur Assign This Preset.
- **Random at Spawn** — Tire une entrée valide à l’apparition. Le pourcentage de chaque entrée dépend du poids total des entrées valides.
- **Shared Set** — Enregistre et applique les deux mains dans un même préréglage. Les dégâts sont réglables pour chaque main.

![Trois entrées Random at Spawn et leurs pourcentages sur L-Hand](assets/media/guides/dw-034-dual-wield/left-hand-random.png "NeoForge 1.21.1 / DW 0.3.4. Des poids de 2, 1 et 1 donnent 50 %, 25 % et 25 %. Les cases servent à la suppression groupée. Cliquez sur une ligne pour la modifier.")

Avec MS-Mobius Gunspack installé, sélectionnez une fois une paire **Mobius Scorpion Twins** compatible pour équiper les deux mains. Le nom affiché dépend de la langue du pack d’armes.

![Les deux mains du PNJ sont équipées dans l’aperçu après la sélection d’une paire](assets/media/guides/dw-034-dual-wield/twins-preview.png "Capture NeoForge 1.21.1 / DW 0.3.3. Vérifiez les deux mains après avoir choisi la paire.")

## 3. Vérifier le tir et le rechargement à gauche

Dans **Senses**, choisissez la posture **Ranged** puis sélectionnez une créature de test dans **Targets**. Activez **Reload / Supply Ammo** dans **Ammo**, enregistrez et placez la cible à portée et en vue.

![Le PNJ tire de face, avance, recharge à gauche puis reprend le tir](assets/media/guides/dw-034-dual-wield/dual-fire.mp4 "Forge 1.20.1 / DW 0.3.4 / CustomNPCs. Vers trois secondes, observez le rechargement à gauche pendant que la main droite continue à tirer.")

![Le PNJ vu de face vise avec ses deux pistolets](assets/media/guides/dw-034-dual-wield/both-hands-aim.png "La main droite du PNJ est à gauche de l’image.")

![Le PNJ garde son pistolet droit pointé devant lui et abaisse le gauche](assets/media/guides/dw-034-dual-wield/left-hand-reload.png "Rechargement à gauche. La main droite peut tirer tant qu’elle a des cartouches et que les conditions de tir sont réunies.")

Chaque main suit séparément ses cartouches et son temps de rechargement. Activez **Independent Reload Setup** pour appliquer une règle de rechargement propre à la main gauche. Si l’option est désactivée, cette main utilise la règle de droite. **Combined RPM** définit la cadence cible commune. La valeur 0 applique la règle Fire Rate choisie.

## Si une seule main tire

- Vérifiez **Double-Handed**, les deux pistolets TaCZ compatibles et **Save**. Les armes PointBlank et SuperbWarfare utilisent l’intégration habituelle.
- Avec **Shared Set**, vérifiez les deux emplacements du jeu choisi. **Random at Spawn** exige une entrée valide.
- Vérifiez la visibilité, le ciblage et les munitions de réserve. Les deux mains peuvent commencer et terminer leur rechargement à des moments différents.

[Munitions et rechargement](#dochi-warfare/warfare-reload-ammo) · [Intégration des armes](#dochi-warfare/warfare-gun-integrations)

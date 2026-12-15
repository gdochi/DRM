---
title: Collections et construction de ponts
slug: cards-decks
order: 1530
description: Dépôts voûtés, tirages réguliers et animés, raretés et exigences du pont.
product: mwent
category: Factions et cartes
section: cards
status: Guide
version: 0.1.1
audience: Joueurs
translationSource: en
translationMethod: assisted
---

## Acquérir et stocker des cartes

Collectez les cartes physiques et les packs distribués par le serveur. L'acquisition du marchand et du coffre dépend des paramètres du serveur; les opérateurs peuvent [guide d'acquisition](#mwent/acquisition). Recevoir une carte est séparé de la déposer dans le coffre-fort.

Avec un curseur vide, cliquez avec le bouton droit sur une pile de cartes dans votre inventaire ou un coffre pour déposer sa quantité. Ouvrez le coffre-fort avec la clé par défaut **V**, qui peut être rebond. Retirez les cartes pour obtenir des objets physiques à nouveau.

La construction de deck ajoute des quantités possédées dans le coffre-fort et l'inventaire du joueur. Les coffres et les cartes des autres joueurs sont exclus. Ajouter des cartes à un deck ou les utiliser dans un match ne les consomme pas. Les cartes réservées pendant la préparation ou le jeu ne peuvent pas être retirées du coffre-fort.

## Tirages réguliers et animés

Les tirages réguliers et animés sont des objets physiques distincts et des comtes possédés, mais partagent la limite de copie de la même carte. L'animation n'améliore pas les statistiques de combat.

**Rarity** a quatre valeurs : Commun, Rare, Epic et Légendaire. Le **Bronze / Gold frame** détermine la limite de doublon. Ne pas déduire cette limite de la rareté seule.

## Créer un deck

![Filtrez par faction dans l’encyclopédie et vérifiez les provisions et la limite d’exemplaires à droite.](assets/media/guides/mwent-standalone/collection.png "MWENT 0.1.1 / Fabric 26.3 · EN. Filtrez par faction dans l’encyclopédie et vérifiez les provisions et la limite d’exemplaires à droite.")

1. Ouvrez **My Decks → New Deck** depuis le coffre-fort, l'encyclopédie ou la préparation au combat.
2. Choisissez une faction et vérifiez le chef et la limite de provision.
3. Ajoutez une faction ou des cartes neutres, nommez le deck et enregistrez-le.
4. Sélectionnez le deck sauvegardé avant un match. Réparez d'abord les exigences incomplètes ou les copies possédées manquantes.

Vous pouvez associer les cartes de votre faction à des cartes neutres.

| Besoins | Deck complet |
| --- | --- |
| Cartes | 25–40 |
| Unités | Au moins 13 |
| Provisions | Au plus 150 plus le bonus du leader sélectionné |
| Même carte Gold | Tout au plus un |
| Même carte Bronze | Tout au plus deux |
| Propriété | Tout au plus la quantité combinée de coffre-fort et d'inventaire |
| Faction | Faction choisie et neutre |

Économisez jusqu'à seize ponts. Les brouillons incomplets peuvent être enregistrés mais ne peuvent pas entrer automatiquement une correspondance. Changer de faction efface la composition et nécessite un nouveau chef ; changer seulement le chef préserve les cartes et revérifie la nouvelle limite.

## Encyclopédie et inspection

L'encyclopédie n'accorde ou ne consomme pas de cartes. Sélectionnez des cartes pour lire les noms, les factions, la rareté, le pouvoir, les provisions et les capacités. Faites un clic droit dans la bataille pour plus de détails. Distinguer les valeurs de base des valeurs actuelles affectées par les dégâts ou les boosts.

![Faites un clic droit sur une carte en main pour lire ses capacités, puis revenez au combat.](assets/media/guides/mwent-standalone/inspect.mp4 "MWENT 0.1.1 / Fabric 26.3 · EN. Faites un clic droit sur une carte en main pour lire ses capacités, puis revenez au combat.")

Vous pouvez consulter les cartes que vous ne possédez pas. Vérifiez les valeurs et effets actuels en jeu.

Utilisez le [spécification catalogue](#mwent/card-catalog) pour les valeurs et les capacités des cartes [Libérer l'historique](#mwent/releases) pour les ajouts et les changements.

## Ancienne version de MWENT · Si un modèle de carte DNPC est manquant

Depuis 0.1.5, DNPC les paramètres du modèle Gecko sont lus et les aperçus temporaires créés pendant le chargement des ressources sont actualisés. Le modèle, les ressources et les bibliothèques de rendu optionnelles doivent être disponibles ; une entrée de catalogue n'installe pas l'intégration.

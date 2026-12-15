---
title: Présentation et installation de MWENT
slug: start
order: 1500
description: Installez MWENT ou consultez la documentation de MWENT historique.
product: mwent
category: Débuter
section: play
status: Guide
version: 0.1.1
audience: Joueurs / opérateurs de serveur
translationSource: en
translationMethod: assisted
---

## Qu’est-ce que MWENT ?

**MWENT** est un jeu de cartes tactique utilisant Minecraft Créatures et armées. Déployez des cartes dans des sockets fixes avant/arrière, combinez les voisins, les ordres et les capacités de leader, et gérez votre main restante pour gagner deux tours. Ses stratégies de faction s'inspirent du standalone en ligne **GWENT: The Witcher Card Game**, avec des cartes originales et des interactions construites autour Minecraft les champs de bataille et les prises fixes.

Minigames 0.1.8 ne contient plus MWENT. Installez MWENT séparément pour les parties de cartes et les paquets. L’ancienne édition intégrée est MWENT historique. [MWENT historique](#dochi-minigames/minigames-mwent)

![MWENT bataille avec dix cartes de main, rangées avant / arrière, les scores et le contrôle de passe.](assets/media/guides/minigames-015-neo1211/mwent-battle.png "Minijeux 0.1.5 / NeoForge 1.21.1, interface utilisateur anglaise. Les partitions et les marqueurs ronds sont à gauche, votre main est en dessous, et les ponts, les cimetières et les passes sont à droite. Chaque côté a deux rangées de neuf douilles.")

## Installation

Installez la même version de MWENT côté serveur et côté client, en fonction de votre version de Minecraft et de votre chargeur de mods. MWENT fonctionne de manière autonome.

Arrêtez le serveur et migrez une copie. Le script fourni avec les sources `tools/migrate_world.py` nécessite Python 3.12 ou plus. Indiquez la racine du jeu avec `--game`, le dossier du monde avec `--world` et un chemin encore inexistant avec `--out`. Vérifiez les tables et decks dans une instance séparée avant la bascule.

> Sur Fabric 1.21.1, Minigames 0.1.7 avec MWENT a permis une double entrée avec un débit supplémentaire. Lors du test en 0.1.8, la seconde entrée a été bloquée avant paiement.

> Sur Fabric 26.3, MWENT avec DRM 0.3.5, DNPC 0.1.7 et Minigames 0.1.8 a échoué au démarrage avec Loader 0.19.3 et a démarré avec 0.20.1. Ce constat concerne uniquement cette combinaison.

La capture de combat de Minigames 0.1.5 illustre l’ancienne édition intégrée. [historique des cartes de MWENT historique](#mwent/releases)

## Ouvrir un paquet dans MWENT autonome

La table de la version autonome 0.1.1 a pour identifiant `mwent:mwent_table`. Il existe dix paquets de base. Dans cet exemple de Volkar, révélez les quatre cartes extérieures puis cliquez sur le cadenas central.

![Cette capture du client utilise des cartes prédéfinies du sceau au résultat. Elle ne vérifie pas la remise côté serveur.](assets/media/guides/dec-20261213/pack.mp4 "MWENT 0.1.1 / Fabric 26.3 · EN. Cette capture du client utilise des cartes prédéfinies du sceau au résultat. Elle ne vérifie pas la remise côté serveur.")

![Choisissez une carte parmi trois. Le résultat affiche les quatre premières cartes et votre choix.](assets/media/guides/dec-20261213/pack-0.png "MWENT 0.1.1 / Fabric 26.3 · EN. Choisissez une carte parmi trois. Le résultat affiche les quatre premières cartes et votre choix.")

## Apprendre en jouant

1. Cliquez avec le bouton droit sur une table MWENT et sélectionnez **AI Battle → Learn by Playing**, ou utilisez Apprendre en jouant sur l'écran de démarrage MWENT.
2. Identifiez le champ de bataille, la main, le score et les marqueurs ronds. Faites un clic droit sur une carte pour l'inspecter.
3. Pratiquez le placement, les tours de fin, les ordres, les leaders, la contiguïté et passez par des actions réelles.
4. Pratiquez une transition ronde et mulligan, puis jouer un match complet.

Les cours ne nécessitent pas de cartes possédées et n'ont pas de frais d'entrée, de récompenses ou de limite de temps. Sélectionnez les leçons librement. Continue Learning ouvre la première leçon inachevée ; les leçons interrompues reprennent leur état de pratique. Précédent / Suivant revisite les explications sans rembobiner les cartes ou les scores.

## Pratique de l'IA et matchs des joueurs

| Mode | Démarrage |
| --- | --- |
| Pratique de l'IA | Choisissez un adversaire à la table et préparez votre deck. La liste par défaut en affiche trois par faction, soit 18. |
| Match de joueur | Deux joueurs se joignent à la même table, choisissent des decks et les deux pressent Prêt. Le serveur vérifie les decks de cartes possédées. |
| Spectateurs | Rejoignez une table complète ou un match en cours pour voir le champ public et marquer des points. Les mains cachées et l'ordre du pont ne sont pas révélés. |

Fabriquez un **MWENT table** à partir de deux livres, une laine verte et cinq planches: livre / laine verte / livre; trois planches; planche / vide / planche. Commencer une partie ne consomme pas la table ou les cartes utilisées dans le jeu.

Poursuivez avec [comment jouer](#mwent/how-to-play), [six factions](#mwent/factions) et [collections et decks](#mwent/cards-decks).

---
title: Filtrer le radar des entités
slug: dwa-radar
order: 1420
description: Gardez les ennemis sur la minicarte et toutes les créatures sur la carte.
product: dochi-world-atlas
category: Styles et radar
section: display
status: Guide pratique
version: 0.1.4
audience: Joueurs et créateurs
translationSource: en
translationMethod: assisted
---

## Un filtre par carte

1. **O → Entities → Map to edit → Minimap → Mobs on minimap → Hostile only**.
2. **Map to edit → World map → Mobs on world map → All**. Pour chercher des animaux, choisissez **Non-hostile only**. **Off** masque les créatures. Les joueurs se règlent dans **General → Show nearby players**.
3. **Entity marker size → Apply**. Par défaut, 50 % sur la minicarte et 75 % sur la carte. Chaque taille peut atteindre 150 % sans changer votre repère.

![Comparez le cochon et le zombie à 50 et 75 %.](assets/media/guides/dwa-013/entity-icons.mp4 "Comparez le cochon et le zombie à 50 et 75 %.")

## Choisir les symboles

| Repères | Résultat |
| --- | --- |
| Auto mob icons | Icône personnalisée → espèce → catégorie |
| PNG or symbol | PNG attribué ou du pack, sinon catégorie |
| Category symbols | Un symbole par groupe, par exemple un crâne pour les ennemis |
| Colored dots | Rouge pour les ennemis, vert pour les animaux terrestres, bleu pour les aquatiques, orange pour les véhicules et violet pour les apprivoisés |

**Icon border** — Gold (default) / None / Category color / Dark border / Map theme.

![90 sprites de Minecraft parmi les 405 identifiants pris en charge. [Utiliser un PNG](#dochi-world-atlas/dwa-textures).](assets/media/dwa-vanilla.png "90 sprites de Minecraft parmi les 405 identifiants pris en charge. [Utiliser un PNG](#dochi-world-atlas/dwa-textures).")

## Si une créature manque

Tous les cinq ticks, le radar vérifie les entités suivies par le client dans un rayon de 128 blocs. Il en affiche au plus 128 par carte et sépare surface et sous-sol. Invisibles, spectateurs, porte-armures, objets au sol, projectiles et parties annexes sont normalement exclus. Les [PNJ DRM](#dochi-world-atlas/dwa-npc-icons) ont leurs propres règles.

Vérifiez aussi la hauteur. L’écart maximal est de 20 blocs en surface et de 6 sous terre. Un plancher entre deux tunnels peut masquer le repère. Une créature BattleWorks sans action de PNJ ni icône propre peut apparaître si le serveur l’autorise.

Les sprites incluent Minecraft et les mods suivants selon leur disponibilité.

- Alex’s Mobs · Alex’s Caves · Naturalist · Critters and Companions · Aquaculture · Ecologics
- Ice and Fire · Cataclysm · Mowzie’s Mobs

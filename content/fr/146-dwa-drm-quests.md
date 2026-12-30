---
title: Suivre les quêtes DRM
slug: dwa-drm-quests
order: 1430
description: Ouvrez le journal, suivez le guidage et associez des coordonnées aux objectifs.
product: dochi-world-atlas
category: Suivi des quêtes
section: quests
status: Guide pratique
version: 0.1.5
audience: Joueurs et créateurs
translationSource: en
translationMethod: assisted
---

## Traverser la rivière

1. **O → World map → Show DRM quest locations automatically → Apply**. Utilisez un monde avec DRM et un objectif de visite actif.
2. **M** → Cliquez sur l’icône ou le nom. Faites défiler le panneau pour lire description, progression et récompenses. Utilisez **Prev / Next** si plusieurs quêtes partagent le même bloc en X/Z.

![Journal ouvre Across the River dans DRM. La visite de la tour est encore à 0/1.](assets/media/guides/dwa-013/drm-quest-journal.mp4 "Journal ouvre Across the River dans DRM. La visite de la tour est encore à 0/1.")

**Track quest** → Fermez la carte. Le HUD affiche jusqu’à trois destinations avec cap et distance horizontale. À 0 m, vérifiez la hauteur et l’objectif.

![Suivez E vers l’est. Le guidage disparaît à la tour. Le repère créé avec Pin est indépendant.](assets/media/guides/dwa-013/drm-quest-tracking.mp4 "Suivez E vers l’est. Le guidage disparaît à la tour. Le repère créé avec Pin est indépendant.")

Ouvrez **Journal** depuis la carte du monde ou la liste des objectifs de DRM.

## Lire les repères

| Réglage | Quand il apparaît |
| --- | --- |
| Available quests | Point d’exclamation jaune sur un PNJ visible et chargé avec `quest_start` |
| Active objectives | Visite, chasse ou collecte accessible à un endroit connu. Un identifiant seul ne suffit pas. |
| Turn-in locations | Point d’interrogation vert sur un PNJ avec `quest_turn_in` |

Les conditions du dialogue restent en vigueur. Le lieu peut rester visible après **Stop tracking**. Activez **Tracked quests only** pour masquer les autres. **Quests on world map** et **Quests on minimap** sont indépendants. **Show quest details on click** contrôle le panneau et ses actions.

Dans **Quest icons**, **Map theme** suit le cadre. **Tinted symbols** active **Quest symbol color**. Choisissez **Classic** pour les icônes d’origine.

Si **M → Quests** est vide, vérifiez les autorisations des repères privés, des objectifs actifs et des quêtes sur la carte. Si **Tracked quests only** est imposé, suivez d’abord la quête. Le HUD ne guide que vers les destinations suivies.

## Référence pour les créateurs

Ajoutez ce champ à l’objectif de chasse ou d’objet. DRM vérifie la réussite. Le serveur envoie jusqu’à 128 lieux de votre dimension.

```json
{
  "atlasLocation": {
    "dimension": "minecraft:overworld",
    "position": [120, 64, -80],
    "radius": 8
  }
}
```

Pour masquer toute la quête, utilisez `visibility.showOnMap = false` et pour un seul objectif `"showOnMap": false`.

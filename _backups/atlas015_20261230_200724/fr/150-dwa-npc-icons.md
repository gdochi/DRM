---
title: Icônes de PNJ DRM et règles JSON
slug: dwa-npc-icons
order: 1450
description: Attribuez une enseigne commune aux boutiques puis personnalisez un marchand.
product: dochi-world-atlas
category: Lieux et serveur
section: server
status: Guide pratique
version: 0.1.4
audience: Créateurs et opérateurs
translationSource: en
translationMethod: assisted
---

## Choisir une icône pour les boutiques

Installez DRM pour éditer les icônes. En 26.3 utilisez [DNPC](#dochi-npc-core/npc-core-setup). Ouvrez les réglages du serveur avec le niveau d’opérateur 2 ou plus.

1. **O → Server settings → General → Show DRM NPC icons → Apply**. Ouvrez ensuite **Map icon editor**.
2. **Defaults by type → NPC Shop JSON → Choose icon**. Activez **Default icons by type**. Parcourez les 1 476 icônes de [Nikoichu](https://nikoichu.itch.io/pixel-icons) ou utilisez le filtre RPG.
3. **Size** 8–64 · **Tint** `4AB7FF` · **Minimap** / **World map** / **Show name**. Vérifiez l’aperçu et choisissez **Save and apply**. Testez un PNJ associé à une boutique.

## Personnaliser un fichier ou un PNJ

| Portée | Action |
| --- | --- |
| JSON | **Add JSON exception → JSON rules → DRM JSON type → JSON file**. Choisissez avec Find. Un champ vide couvre tout le type. La valeur Priority la plus élevée gagne, puis la première règle en cas d’égalité. |
| DNPC | **Addons → Map icon → Selected NPC**. Activez l’icône, choisissez l’image puis cliquez sur **Save** dans l’éditeur du PNJ. Seul ce PNJ change. |
| NPC Basic (anciennes versions) | **Map icon → Custom NPC icon**. Enregistrez dans l’éditeur principal. |

Dupliquez la règle, changez le fichier et vérifiez la priorité. **Use default icon for this type** rétablit l’icône du type. Seules les cibles enregistrées apparaissent. Cobblemon Editor peut ajouter les rôles de dresseur, Poké Mart et Nurse Joy.

Choisissez une enseigne dorée pour les boutiques, puis un poisson pour le fichier de la poissonnerie avec priorité 20. Une règle sans fichier de priorité 10 laisse le poisson visible. L’icône individuelle du marchand reste prioritaire.

## Quelle icône est retenue ?

- La désactivation générale, un PNJ masqué ou les conditions de DRM peuvent bloquer l’affichage. **Show** l’emporte uniquement sur une règle correspondante désactivée.
- PNJ personnalisé → règle → type → PNJ par défaut. L’ordre courant est quête, téléporteur, boutique puis dialogue.

## Portée des icônes

Le serveur actualise normalement chaque seconde jusqu’à 512 PNJ chargés dans la dimension à 4 096 blocs maximum, les plus proches en premier. Une fois déchargés, ils disparaissent. Pour un lieu fixe, utilisez [Places](#dochi-world-atlas/dwa-places).

Xaero’s Minimap, Xaero’s World Map et JourneyMap 6 fonctionnent séparément. Ajoutez les bibliothèques de chaque carte. Xaero Fair Play masque la couche de la minicarte. Voir [fichiers et restauration](#dochi-world-atlas/dwa-files).

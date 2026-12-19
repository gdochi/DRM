---
title: Premiers pas avec World Atlas
slug: dwa-start
order: 1400
description: Installez DWA, ouvrez la carte et marquez le chemin du retour au camp.
product: dochi-world-atlas
category: Exploration
section: explore
status: Guide pratique
version: 0.1.4
audience: Joueurs et créateurs
translationSource: en
translationMethod: assisted
---

**Dochi's World Atlas (DWA)** intègre une carte du monde, une minicarte et un radar. DWA suffit pour explorer et retrouver votre camp.

![Au carrefour, la flèche tourne et le nord reste en haut de la minicarte.](assets/media/guides/dwa-013/minimap.mp4 "Au carrefour, la flèche tourne et le nord reste en haut de la minicarte.")

## Installation et migration depuis MapIcon Integration

| Minecraft | Chargeur | Java |
| --- | --- | --- |
| 1.20.1 | Forge | 17 |
| 1.21.1 | Fabric / NeoForge | 21 |
| 26.3 | Fabric / NeoForge | 25 |

1. Sauvegardez le profil et le terrain exploré. Retirez l’ancien JAR de MapIcon Integration du client et du serveur.
2. Installez des deux côtés le fichier `dochi_world_atlas-0.1.4-*.jar` adapté. Sur Fabric, ajoutez Fabric API.
3. [CurseForge](https://www.curseforge.com/minecraft/mc-mods/dochi-s-world-atlas) répertorie aussi les anciennes versions. Vérifiez l’identifiant `dochi_world_atlas` et supprimez les doublons.

Les deux cartes sont actives sur un nouveau profil. Dans les réglages personnels de **O**, activez **General → Use personal settings**. Réglez séparément **World map → Enable world map** et **Minimap → Show minimap**, puis validez avec **Apply**. Les lieux et quêtes des vidéos en anglais sont des exemples.

## Marquer le camp avant de partir

1. Visez le feu de camp et appuyez sur **G**. Éloignez-vous pour voir le repère au bord de la minicarte.
2. **M → My pings** ouvre la liste. Nommez le repère Camp, fermez avec **M** et suivez le repère de la minicarte.
3. Ouvrez les réglages avec **O**. Modifiez les touches dans **Controls → Key Binds → Dochi's World Atlas**. `[` ouvre l’éditeur de lieux des opérateurs.

## Choisir les intégrations

- [Carte et grottes](#dochi-world-atlas/dwa-maps) · [Repères privés](#dochi-world-atlas/dwa-pings) · [Radar](#dochi-world-atlas/dwa-radar) — DWA seul
- [Journal et PNJ](#dochi-world-atlas/dwa-drm-quests) — Ajoutez DRM pour ses quêtes et les [icônes de PNJ](#dochi-world-atlas/dwa-npc-icons). Xaero’s Minimap, Xaero’s World Map et JourneyMap 6 sont facultatifs et indépendants.
- [FTB Quests](#dochi-world-atlas/dwa-ftb) · [Cobblemon](#dochi-world-atlas/dwa-textures) — Chaque intégration nécessite le mod correspondant sur une version compatible.
- [Migration et fichiers](#dochi-world-atlas/dwa-files) · [Règles du serveur](#dochi-world-atlas/dwa-policy)

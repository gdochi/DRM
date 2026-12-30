---
title: Profils, migration et dépannage
slug: dwa-files
order: 1455
description: Retrouvez profils, repères, terrain et images puis résolvez les conflits.
product: dochi-world-atlas
category: Lieux et serveur
section: server
status: Guide pratique
version: 0.1.4
audience: Créateurs et opérateurs
translationSource: en
translationMethod: assisted
---

## Éléments à sauvegarder

| Emplacement | Chemin | Contenu |
| --- | --- | --- |
| Serveur | `config/dochi_world_atlas/default.json` | Profil initial, réglages et lieux |
| Serveur | `config/dochi_world_atlas/active.txt` | Nom du JSON actif |
| Client | `config/dochi_world_atlas/client/display.json` | Préférences d’affichage |
| Client | `config/dochi_world_atlas/client/pings/` | Repères et destination |
| Client | `dochi_world_atlas_cache/` | Terrain exploré |
| DRM | `config/dochi_rpg_maker/assets/textures/icons/` | PNG serveur et dossier `nikoichu/` |

Sauvegardez ensemble les profils, les ressources DRM et le monde. Les réglages individuels suivent le PNJ. Les repères et le terrain sont séparés par compte, adresse du serveur ou dossier du monde et dimension.

## Migration depuis MapIcon

Si un nouveau dossier manque, DWA réutilise l’ancien sur place. Vérifiez les deux avant de créer un dossier vide.

- `config/dochi_mapicon_integration/` → `config/dochi_world_atlas/`
- `dochi_mapicon_cache/` → `dochi_world_atlas_cache/` · Lecture des `.dmi` avec priorité aux `.dwa`.
- Les raccourcis, données des PNJ et anciens chemins restent lisibles. Utilisez `dochi_world_atlas` pour les nouveaux packs. Recompilez les extensions Java avec `net.dochi.worldatlas`.

La casse et l’omission du port par défaut `25565` ne changent pas le serveur. Les autres ports ont des caches distincts. DWA copie les anciennes tuiles retrouvées sans supprimer les originaux.

## Enregistrer le bon profil

**Load** ouvre un brouillon. **Save and apply** et **Save as and apply** activent le profil enregistré. Vérifiez **Active**. En cas de conflit, notez vos modifications avant **Reload saved settings** qui efface le brouillon. Resélectionnez le PNJ et réappliquez les changements utiles.

Si l’enregistrement de l’icône échoue, le serveur conserve le profil précédent. Vérifiez le fichier actif avant de réessayer. Un profil accepte 128 règles JSON et 64 dimensions au maximum dans 64 Kio.

## Dépannage

- **Forge 1.20.1** — Mettez à jour client et serveur pour les envois fractionnés des grandes cartes.
- Un fichier de repères illisible est sauvegardé en `.bak` au prochain enregistrement.
- **M / O** — Vérifiez touches, JAR client et serveur puis [règles](#dochi-world-atlas/dwa-policy). Si les deux cartes sont désactivées, le relevé cesse.
- **PNG** — Pour les [PNJ DRM](#dochi-world-atlas/dwa-npc-icons), placez `vendor.png` dans icons et utilisez **External images** ou saisissez `dochi_rpg_maker:textures/icons/vendor.png`. Utilisez un PNG fixe de 32×32 ou 64×64, maximum 1024×1024. Rechargez le pack si vous réutilisez l’identifiant.
- Ancien terrain après réinitialisation — Fermez le jeu. Sauvegardez puis déplacez le cache actif. Gardez l’original jusqu’à vérification de la nouvelle carte.
- `recovered.json` — Consultez le journal et réparez une copie du profil. Vérifiez la taille et les chemins avant application.

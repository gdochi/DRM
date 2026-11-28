---
title: Invoquer des créatures et créer des préréglages
slug: battleworks-mob-presets
order: 218
description: Invoquez une créature intégrée et réutilisez son modèle, son schéma de combat, son butin et ses déplacements hors combat.
product: mob-editor
section: start
category: BattleWorks
status: Guide
version: 0.1.9
tags:
  - battleworks
  - presets
translationSource: en
translationMethod: assisted
---

## Invoquer une première créature

1. Utilisez la **BattleWorks Wand** en Créatif ou exécutez `/dochi_battleworks` en tant qu’opérateur. Avec DRM installé, ouvrez aussi **BattleWorks → Mob Presets** dans le sélecteur d’éditeurs.
2. Sélectionnez **Stone Gate Sentinel** dans **Mob Presets**. Vérifiez le modèle dans l’aperçu et le **Battle Pattern** associé.
3. Choisissez **Summon in World**. Vous pouvez aussi invoquer la même créature par commande. Cet exemple la place cinq blocs devant vous, dans la direction de votre regard.
4. Passez en Survie dans une zone de test et approchez-vous pour voir ses attaques. La tête et le bras gauche de **Tendril Host** se brisent séparément. Des têtes poussent sur **Lernaean Hydra**. Utilisez Tab pour afficher les identifiants de la commande.

```text
/dbw mob summon dochi_battleworks:stone_gate_sentinel ^ ^ ^5
```

![Parcourez les modèles de Mob Presets et invoquez Tendril Host dans le monde.](assets/media/guides/four-mods-20261129/battleworks-mob-presets.mp4 "NeoForge 1.21.1, interface en anglais. Ouvrez Mob Presets, comparez les modèles puis invoquez Tendril Host.")

## Créer un préréglage et modifier une créature placée

1. Choisissez **Create New**, donnez au brouillon un **Preset ID** unique avec espace de noms et choisissez des entrées dans **Models** et **Battle Patterns**. Ouvrez un dossier pour y limiter la recherche.
2. Choisissez la créature **BattleWorks** ou **Dochi NPC** si vous disposez d’une installation compatible de DNPC. Pour une créature BattleWorks, **Loot Table ID** peut désigner une table de butin enregistrée sur le serveur.
3. Dans **Stats & Movement**, réglez la santé maximale et le comportement hors combat. **Wander** utilise un rayon autour du point d’apparition. **Patrol** suit des points X,Z relatifs. Le multiplicateur de vitesse s’applique hors combat.
4. Utilisez **Save** avant l’invocation. L’éditeur signale les modifications en attente avant le changement de préréglage. Pour modifier une seule créature BattleWorks déjà placée, ouvrez-la dans **NPC Basic** de DRM et choisissez **Apply to This Mob**.

Le serveur stocke les préréglages dans `config/dochi_rpg_maker/mobs/battleworks_presets/`. Consultez ensuite [les régions d’impact et les ruptures](#mob-editor/battleworks-hit-regions) ou [l’enregistrement des fichiers de combat](#mob-editor/battleworks-files).

Les tirs et projectiles propres à TaCZ et le schéma armé d’Ashline Marshal utilisent une installation compatible de TaCZ sous Forge 1.20.1 ou Fabric/NeoForge 1.21.1. Le verrouillage de cible est désactivé à la première installation. Activez-le dans les réglages de BattleWorks via la liste **Mods**. Sous Fabric, utilisez Mod Menu.

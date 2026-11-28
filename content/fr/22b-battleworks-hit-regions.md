---
title: Régions d’impact et parties destructibles
slug: battleworks-hit-regions
order: 229
description: Définissez les régions sensibles, leurs réactions et le modèle après la rupture d’une partie.
product: mob-editor
section: combat
category: BattleWorks
status: Guide
version: 0.1.9
tags:
  - battleworks
  - hitboxes
translationSource: en
translationMethod: assisted
---

## Définir une région d’impact

1. Dans Mob Editor, choisissez **Combat Rules → Hit Regions → Hit Detection Type → Advanced**. Utilisez **Add** pour créer une région, par exemple la tête, et donnez-lui un **Region ID** unique.
2. **Center X/Y/Z** sont des décalages en blocs à partir des pieds. **Width/Height/Depth** donnent la taille de la boîte, qui tourne avec le corps. Vérifiez les coordonnées si vous copiez la région vers un modèle de taille différente.
3. Renseignez **Hit Animation Clip** pour les impacts, puis **Damage to Break** et **Break Animation Clip** pour une rupture après des dégâts cumulés. À zéro, la région réagit aux impacts sans se briser.
4. Choisissez un **Replacement Model** entier ou le nom de l’os racine à masquer dans **Model Bone**. Le changement se produit après **Animation Duration**. Si le nouveau modèle d’un PNJ GeckoLib de DRM utilise un autre fichier, renseignez **Replacement Animation File**.
5. Pour déclencher un schéma lors d’un impact, sélectionnez la région dans le déclencheur passif **Hit Region**. Les conditions de cible, le délai et la file d’attente du schéma s’appliquent.

## Tester avec Tendril Host

Exécutez `/dbw mob summon dochi_battleworks:tendril_host`. Visez à tour de rôle la tête et le bras gauche de la créature et comparez l’apparence après chaque rupture. L’exemple intégré conserve les deux changements quel que soit l’ordre.

Les coups de mêlée utilisent la direction du regard côté serveur. Les projectiles utilisent la trajectoire de collision. Avec TaCZ compatible sous Forge 1.20.1 ou Fabric/NeoForge 1.21.1, les balles détectent aussi les régions. Les dégâts de zone ou sans trajectoire exploitable restent des dégâts ordinaires.

Le serveur restaure les régions brisées et le modèle de la créature après un redémarrage. Réappliquez le fichier de combat pour réinitialiser son état et son apparence. **Disabled** conserve les définitions et rétablit les dégâts ordinaires. Consultez [les hitboxes d’attaque](#mob-editor/battleworks-hitboxes) pour régler le volume du coup porté par la créature.

![Le modèle de la tête de Tendril Host change à la rupture de la partie.](assets/media/guides/four-mods-20261129/battleworks-tendril-break.mp4 "NeoForge 1.21.1 avec TaCZ. Une partie réelle montre l’impact, la rupture et le nouvel aspect.")

---
title: Préférences et règles du serveur
slug: dwa-policy
order: 1445
description: Laissez chacun choisir sa carte et désactivez le radar ennemi.
product: dochi-world-atlas
category: Lieux et serveur
section: server
status: Guide pratique
version: 0.1.4
audience: Créateurs et opérateurs
translationSource: en
translationMethod: assisted
---

## Identifier les réglages actifs

Appuyez sur **O** ou ouvrez Dochi's World Atlas dans la liste des mods (Mod Menu sur Fabric). L’écran titre et les joueurs sans autorisation ouvrent **Personal settings**. Les opérateurs de niveau 2 ou plus ont accès à **General → Server settings** dans le monde. DRM propose aussi **Mods Config → Dochi's World Atlas**.

Validez avec **Apply** avant de changer. Sur serveur dédié ou en réseau local, ouvrez **Global features** comme opérateur ou **Server policy** comme joueur. En solo privé, les préférences personnelles priment.

| Règle | Effet |
| --- | --- |
| Player choice | Préférences personnelles si activées, sinon valeurs du serveur. |
| Force on | Active et verrouille la fonction. On ouvre toujours la carte avec M. |
| Force off | Désactive la fonction. La carte ouverte se ferme. |

## Exemple de serveur survie

1. **Global features → Minimap / World map → Player choice**.
2. **Hostile radar → Force off** · **Non-hostile radar → Player choice** · **Nearby players → Force off**.
3. **Apply**. Le changement est immédiat et préserve les fichiers personnels. Les choix reviennent au déverrouillage. Seul DWA est concerné. Réglez les cartes externes séparément.

## Autres réglages

- **Terrain mapping** · **Personal pings** · **Quest markers**. Sans carte, le relevé du terrain et le radar s’arrêtent. Le suivi automatique est indépendant des repères privés.
- [DRM](#dochi-world-atlas/dwa-drm-quests) — `questOffers` / `questActive` / `questReports` / `questTrackedOnly` / `questWorld` / `questMini` / `questDetails`. Désactiver les détails masque progression, récompenses et actions.
- Les nouveaux profils laissent le choix. Les anciennes fonctions désactivées passent à Force off. Resélectionnez et appliquez la règle pour remplacer les restrictions par carte ou fournisseur.

## Référence du profil

Après avoir appliqué l’exemple, vérifiez ces champs de `globalFeatures` dans le profil actif. Conservez les autres réglages.

```json
{
  "globalFeatures": {
    "minimap": "PLAYER_CHOICE",
    "worldMap": "PLAYER_CHOICE",
    "playerRadar": "FORCE_OFF",
    "monsterRadar": "FORCE_OFF",
    "animalRadar": "PLAYER_CHOICE"
  }
}
```

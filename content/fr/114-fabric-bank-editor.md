---
title: Créer une banque et des dépôts à terme
slug: bank-editor
order: 86
description: Associez une banque à des guichetiers PNJ et configurez les devises, les intérêts, les retraits et les produits.
product: core-fabric
section: currency-editor
category: Bank Editor
status: Guide
version: 0.3.4
tags:
  - bank
  - currency
translationSource: en
translationMethod: assisted
---

## Enregistrer une banque et associer un PNJ

1. Dans **Bank Editor → Bank policy** de DRM, nommez et activez la banque, puis définissez le plafond par devise. Désactivez **Interest on basic accounts** pour permettre le stockage sans intérêts.
2. Dans **Shared currencies**, activez les devises acceptées. Choisissez les devises DRM actives, dont celles à coupures personnalisées, ou CobbleDollars si disponible. Spur de Create: Numismatics est une intégration facultative sous Forge 1.20.1 et NeoForge 1.21.1. Enregistrer la liste met à jour toutes les banques et leurs guichets.
3. Utilisez **Save**. Ciblez un PNJ, sélectionnez son fichier dans **NPC Apply → Bank**, puis appliquez-le. **Apply to NPC** est également disponible quand l’éditeur a une cible. Dans un choix de dialogue, l’action **Go Bank** ouvre la banque associée au PNJ qui parle.
4. Côté joueur, ouvrez le guichet et sélectionnez une devise. Saisissez un montant, vérifiez le calcul du serveur et confirmez le dépôt ou le retrait. Les guichets de la même politique partagent le solde de chaque joueur.

![L’écran joueur affiche le montant du dépôt et le solde qui en résulte.](assets/media/guides/four-mods-20261129/drm-player-bank-quote.png "DRM 0.3.2 / Fabric 26.3, interface en anglais. Lisez Review transaction puis choisissez Confirm pour déposer.")

## Configurer les intérêts et les produits

- **Real ticks** compte les ticks de jeu du serveur. **World ticks** suit l’heure du monde, y compris le sommeil et les sauts vers l’avant. Les deux horloges s’arrêtent si le serveur est arrêté ou en pause.
- Dans **Term deposits**, configurez la devise, la durée et le nombre de périodes, le taux fixe, les intérêts simples ou composés et le retrait anticipé. Le joueur souscrit avec son solde bancaire et récupère le retrait sur ce solde. Avant l’échéance, le produit peut verser les intérêts acquis, annuler les intérêts positifs ou bloquer le retrait.
- Avec **Relation interest**, appliquez les groupes et scores DNPC. Le compte courant peut rapporter des intérêts ou se déprécier. Vérifiez les petits montants à deux guichets et le retrait anticipé avant d’ouvrir aux joueurs.

Les politiques figurent dans `config/dochi_rpg_maker/banks/definitions/`, et la liste partagée dans `config/dochi_rpg_maker/banks/settings.json`. Les soldes et contrats sont enregistrés à part. Personnalisez le guichet dans le modèle **Bank** de **GUI Maker**. [Créer une devise](#core-fabric/currency-editor)

![Ouvrez Term deposits pour voir la durée, le taux et le retrait anticipé.](assets/media/guides/four-mods-20261129/drm-bank-editor.mp4 "DRM 0.3.4 / NeoForge 1.21.1, interface en anglais. Produits intégrés dans Bank Editor.")

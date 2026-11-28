---
title: Contacts et appels du Cobblephone
slug: cobblemon-phone
order: 555
description: Échangez des numéros, appelez et réglez la politique des appels par dresseur ou pour le monde.
product: drm-cobblemon-editor
section: trainer
category: Cobblephone
status: Guide
version: Fabric / NeoForge 0.3.2
tags:
  - cobblemon
  - cobblephone
translationSource: en
translationMethod: assisted
---

## Échanger des numéros côté joueur

1. Tenez le Cobblephone en main principale et faites un clic droit. Son ID de base est `dochi_cobblemon_editor:cobblephone`. Vous pouvez aussi utiliser `/cobblephone` si vous en possédez un.
2. Parlez à un PNJ configuré et choisissez l’échange de numéros. Pour Radical Cobblemon Trainers ou un dresseur intégré à Cobblemon, accroupissez-vous et faites un clic droit avec le téléphone. Le monde peut enregistrer immédiatement ou exiger un choix ou une victoire.
3. Ouvrez les contacts et sélectionnez un dresseur pour l’appeler. Lors d’un appel entrant, ouvrez le téléphone pour accepter ou refuser. Au bout de 20 secondes, l’appel devient manqué. Pour une revanche, consultez la fiche et rendez visite au dresseur.

![Ouvrez la liste de contacts avec un Cobblephone dans l’inventaire.](assets/media/guides/four-mods-20261129/dce-cobblephone.mp4 "DCE 0.3.2 / NeoForge 1.21.1, interface en anglais. Téléphone du joueur avant l’ajout d’un contact.")

## Régler les appels et leur politique

- Dans **Cobblephone Editor**, choisissez le dialogue initial, les répliques du dresseur et les réponses. Reliez chaque réponse à un nœud suivant ou à la fin de l’appel. Enregistrez, affectez le fichier aux appels ordinaires, de revanche ou scénarisés dans le contact, puis appliquez.
- Placez l’action `cobble_npc:phone_register` sur le choix d’acceptation de l’échange. Ce choix enregistre directement le numéro. Planifiez un appel scénarisé après l’ajout du contact.
- Dans le monde, ouvrez **Mods Config → Cobblephone → Trainer Contact Management** pour chercher des dresseurs RCT ou Cobblemon et régler l’échange, le premier appel, les délais, les intervalles et les horaires. Un dresseur Cobblemon peut personnaliser les réglages de sa classe.
- Désactiver les appels entrants du monde annule les appels en attente ou en cours de sonnerie des dresseurs externes. Les contacts enregistrés restent joignables. Les appels ordinaires exigent aussi l’accord du joueur.

Les objets utilisent `dochi_cobblemon_editor`. Les identifiants existants `cobble_npc` restent employés dans les profils et les actions. [Installer et ouvrir DCE](#drm-cobblemon-editor/cobblemon-editor-setup)

![Trainer Phone Settings avec conditions du premier appel et horaires.](assets/media/guides/four-mods-20261129/dce-trainer-phone-settings.png "DCE 0.3.2 / Fabric 1.21.1, interface en anglais. Choisissez un dresseur puis réglez les délais et horaires dans Incoming Calls.")

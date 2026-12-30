---
title: PNG personnalisés et Cobblemon
slug: dwa-textures
order: 1425
description: Remplacez le cochon, définissez les icônes par mod et différenciez les formes et les Pokémon chromatiques.
product: dochi-world-atlas
category: Styles et radar
section: display
status: Guide pratique
version: 0.1.4
audience: Joueurs et créateurs
translationSource: en
translationMethod: assisted
---

## Changer l’icône du cochon

1. Dans votre pack, placez un PNG carré transparent dans `assets/pack/textures/pig.png` et activez le pack sur chaque client. Le serveur partage uniquement le chemin.
2. **M** → Survolez le cochon pour lire son identifiant. Ouvrez **O → Entities → Edit entity textures**.
3. **Entity ID** → `minecraft:pig` · **Texture PNG path** → `pack:textures/pig.png`. Contrôlez l’aperçu et validez avec **Select → Apply**. Essayez **Auto mob icons** ou **PNG or symbol**.

Les deux cartes partagent 128 identifiants au maximum. Retrouvez l’entrée avec **Next entry** et retirez-la avec **Delete → Apply**. Utilisez des minuscules et évitez `..`

## Chemins du pack

`assets/dochi_world_atlas/textures/radar/`

| Cible | Chemin relatif |
| --- | --- |
| `example:forest/deer` | `example/forest/deer.png` |
| Défaut du mod | `example/_default.png` |
| Vache intégrée | `species/minecraft/cow.png` |
| `cobblemon:pokemon/eevee` | `cobblemon/pokemon/eevee.png` |

## Cobblemon

Avec Cobblemon, survolez le Pokémon pour lire le numéro du Pokédex et la clé. La clé de l’espèce prime sur `cobblemon:pokemon`.

Ordre pour une forme chromatique — `species_form_shiny.png` → `species_form.png` → `species_shiny.png` → `species.png`.

Utilisez les noms en minuscules et remplacez les espaces par des traits de soulignement. Omettez la forme normale. DWA ne fournit pas les images Pokémon. À défaut, le type principal et l’espèce apparaissent. Une étoile dorée signale un chromatique.

Utilisez par exemple `eevee_shiny.png` et `eevee.png`. Pour `addon:example` utilisez `addon/example.png`. DWA cherche aussi dans `assets/cobblemon/textures/gui/pokemon/` et `assets/cobblemon/textures/sprites/`.

## Filtres du pack de données

`data/dochi_world_atlas/tags/entity_type/radar/` utilise `entity_types` sous Forge 1.20.1.

`hide.json` prime sur `include.json`, `friendly.json`, `hostile.json`, `icon_only.json`. Les restrictions des PNJ et l’invisibilité restent en vigueur. Exemple pour inclure une entité facultative.

```json
{"values":[{"id":"example:forest/deer","required":false}]}
```

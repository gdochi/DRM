---
title: PNGs próprios e Cobblemon
slug: dwa-textures
order: 1425
description: Troque o porco, defina ícones por mod e diferencie formas e Pokémon brilhantes.
product: dochi-world-atlas
category: Estilos e radar
section: display
status: Guia de uso
version: 0.1.4
audience: Jogadores e criadores
translationSource: en
translationMethod: assisted
---

## Troque o ícone do porco

1. Coloque um PNG quadrado transparente no pacote de recursos em `assets/pack/textures/pig.png` e ative o pacote em cada cliente. O servidor só compartilha o caminho.
2. **M** → Passe o mouse sobre o porco para ler o ID. Abra **O → Entities → Edit entity textures**.
3. **Entity ID** → `minecraft:pig` · **Texture PNG path** → `pack:textures/pig.png`. Confira a prévia e clique em **Select → Apply**. Teste **Auto mob icons** ou **PNG or symbol**.

Os mapas compartilham até 128 IDs. Use **Next entry** para localizar e **Delete → Apply** para remover. Use minúsculas e evite `..`

## Caminhos do pacote

`assets/dochi_world_atlas/textures/radar/`

| Alvo | Caminho relativo |
| --- | --- |
| `example:forest/deer` | `example/forest/deer.png` |
| Padrão do mod | `example/_default.png` |
| Vaca incluída | `species/minecraft/cow.png` |
| `cobblemon:pokemon/eevee` | `cobblemon/pokemon/eevee.png` |

## Cobblemon

Com o Cobblemon, passe o mouse para ver o número da Pokédex e a chave. A espécie tem prioridade sobre `cobblemon:pokemon`.

Ordem para formas brilhantes — `species_form_shiny.png` → `species_form.png` → `species_shiny.png` → `species.png`.

Use nomes em minúsculas e sublinhados nos espaços. Omita a forma normal. O DWA não inclui imagens de Pokémon. Sem imagem, aparecem tipo principal e espécie. Uma estrela dourada indica um Pokémon brilhante.

Use `eevee_shiny.png` e `eevee.png` para Eevee. Para `addon:example` use `addon/example.png`. O DWA também procura em `assets/cobblemon/textures/gui/pokemon/` e `assets/cobblemon/textures/sprites/`.

## Filtros do pacote de dados

`data/dochi_world_atlas/tags/entity_type/radar/` usa `entity_types` no Forge 1.20.1.

`hide.json` tem prioridade sobre `include.json`, `friendly.json`, `hostile.json`, `icon_only.json`. Invisibilidade e restrições de NPC continuam valendo. Exemplo para incluir uma entidade opcional.

```json
{"values":[{"id":"example:forest/deer","required":false}]}
```

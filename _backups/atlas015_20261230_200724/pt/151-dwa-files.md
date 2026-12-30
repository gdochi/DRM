---
title: Perfis, migração e soluções
slug: dwa-files
order: 1455
description: Localize perfis, marcadores, terreno e imagens e resolva conflitos ao salvar.
product: dochi-world-atlas
category: Locais e servidor
section: server
status: Guia de uso
version: 0.1.4
audience: Criadores e operadores
translationSource: en
translationMethod: assisted
---

## O que copiar

| Local | Caminho | Conteúdo |
| --- | --- | --- |
| Servidor | `config/dochi_world_atlas/default.json` | Perfil inicial, ajustes e locais |
| Servidor | `config/dochi_world_atlas/active.txt` | Nome do JSON ativo |
| Cliente | `config/dochi_world_atlas/client/display.json` | Preferências visuais |
| Cliente | `config/dochi_world_atlas/client/pings/` | Marcadores e destino |
| Cliente | `dochi_world_atlas_cache/` | Terreno explorado |
| DRM | `config/dochi_rpg_maker/assets/textures/icons/` | PNGs do servidor e pasta `nikoichu/` |

Copie os perfis, os recursos do DRM e o mundo. Cada NPC guarda seus ajustes. Marcadores e terreno são separados por conta, endereço do servidor ou pasta do mundo e dimensão.

## Migração do MapIcon

Quando falta uma pasta nova, o DWA reutiliza a antiga. Confira ambas antes de criar uma pasta vazia.

- `config/dochi_mapicon_integration/` → `config/dochi_world_atlas/`
- `dochi_mapicon_cache/` → `dochi_world_atlas_cache/` · Lê `.dmi` e prioriza `.dwa`.
- Atalhos, dados de NPC e caminhos antigos são mantidos. Use `dochi_world_atlas` nos novos pacotes. Recompile extensões Java com `net.dochi.worldatlas`.

Maiúsculas e a omissão da porta padrão `25565` não mudam a identificação do servidor. Outras portas têm caches separados. O DWA copia os blocos de mapa antigos encontrados e mantém os originais.

## Salvar o perfil correto

**Load** abre um rascunho. **Save and apply** e **Save as and apply** ativam o perfil salvo. Confira **Active**. Em caso de conflito, anote as alterações antes de **Reload saved settings**, que descarta o rascunho. Selecione o NPC de novo e reaplique só o necessário.

Se o ícone não for salvo, o servidor mantém o perfil anterior. Confira o arquivo ativo antes de tentar novamente. Cada perfil comporta até 128 regras JSON e 64 dimensões em 64 KiB.

## Soluções

- **Forge 1.20.1** — Atualize cliente e servidor para salvar mapas grandes em partes.
- Um arquivo de marcadores ilegível terá uma cópia `.bak` ao salvar.
- **M / O** — Confira teclas, JARs do servidor e cliente e [políticas](#dochi-world-atlas/dwa-policy). Desativar os dois mapas para o registro.
- **PNG** — Para [NPCs do DRM](#dochi-world-atlas/dwa-npc-icons) coloque `vendor.png` em icons e use **External images** ou digite `dochi_rpg_maker:textures/icons/vendor.png`. Use PNG estático de 32×32 ou 64×64, máximo 1024×1024. Recarregue o pacote se reutilizar o ID.
- Terreno antigo após reiniciar o mundo — Feche o jogo. Copie e mova o cache ativo para outro local. Guarde o original até conferir o novo mapa.
- `recovered.json` — Consulte o log e repare uma cópia do perfil. Confira tamanho e caminhos antes de aplicar.

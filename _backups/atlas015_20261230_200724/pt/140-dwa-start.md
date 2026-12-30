---
title: Primeiro trajeto com o World Atlas
slug: dwa-start
order: 1400
description: Instale o DWA, abra o mapa e marque o caminho de volta ao acampamento.
product: dochi-world-atlas
category: Exploração
section: explore
status: Guia de uso
version: 0.1.4
audience: Jogadores e criadores
translationSource: en
translationMethod: assisted
---

**Dochi's World Atlas (DWA)** inclui mapa do mundo, minimapa e radar. Basta o DWA para explorar e marcar o acampamento para a volta.

![Ao virar no cruzamento, a seta gira e o norte continua no topo do minimapa.](assets/media/guides/dwa-013/minimap.mp4 "Ao virar no cruzamento, a seta gira e o norte continua no topo do minimapa.")

## Instalação e migração do MapIcon Integration

| Minecraft | Carregador | Java |
| --- | --- | --- |
| 1.20.1 | Forge | 17 |
| 1.21.1 | Fabric / NeoForge | 21 |
| 26.3 | Fabric / NeoForge | 25 |

1. Faça backup do perfil e do terreno explorado. Remova o JAR antigo do MapIcon Integration do cliente e do servidor.
2. Instale nos dois lados o arquivo `dochi_world_atlas-0.1.4-*.jar` correspondente. No Fabric, instale também a Fabric API.
3. [CurseForge](https://www.curseforge.com/minecraft/mc-mods/dochi-s-world-atlas) também lista versões antigas. Confira o ID `dochi_world_atlas` e remova duplicatas.

Novos perfis ativam os dois mapas. Nos ajustes pessoais de **O**, ative **General → Use personal settings**. Defina **World map → Enable world map** e **Minimap → Show minimap** separadamente e clique em **Apply**. Os locais e missões dos vídeos em inglês são exemplos.

## Marque o acampamento antes de sair

1. Mire na fogueira e pressione **G**. Ao se afastar, o marcador vai para a borda do minimapa.
2. **M → My pings** abre a lista. Dê o nome Acampamento ao marcador, feche com **M** e siga o marcador do minimapa.
3. Abra as configurações com **O**. Troque as teclas em **Controls → Key Binds → Dochi's World Atlas**. `[` abre o editor de locais para operadores.

## Escolha os complementos

- [Mapa e cavernas](#dochi-world-atlas/dwa-maps) · [Marcadores pessoais](#dochi-world-atlas/dwa-pings) · [Radar](#dochi-world-atlas/dwa-radar) — Apenas DWA
- [Diário e NPCs](#dochi-world-atlas/dwa-drm-quests) — Adicione o DRM para as missões e os [ícones de NPC](#dochi-world-atlas/dwa-npc-icons). Xaero’s Minimap, Xaero’s World Map e JourneyMap 6 são opcionais e independentes.
- [FTB Quests](#dochi-world-atlas/dwa-ftb) · [Cobblemon](#dochi-world-atlas/dwa-textures) — Cada integração requer o respectivo mod em uma versão compatível.
- [Migração e arquivos](#dochi-world-atlas/dwa-files) · [Políticas do servidor](#dochi-world-atlas/dwa-policy)

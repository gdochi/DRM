---
title: Preferências e políticas do servidor
slug: dwa-policy
order: 1445
description: Deixe cada um escolher o mapa e desative o radar de inimigos.
product: dochi-world-atlas
category: Locais e servidor
section: server
status: Guia de uso
version: 0.1.4
audience: Criadores e operadores
translationSource: en
translationMethod: assisted
---

## Identifique os ajustes ativos

Use **O** ou abra Dochi's World Atlas na lista de mods (Mod Menu no Fabric). A tela inicial e os jogadores sem permissão abrem **Personal settings**. Operadores de nível 2 ou superior podem usar **General → Server settings** no mundo. O DRM também oferece **Mods Config → Dochi's World Atlas**.

Use **Apply** antes de trocar. Em servidor dedicado ou LAN, abra **Global features** como operador ou **Server policy** como jogador. No modo individual privado, prevalecem as preferências pessoais.

| Política | Efeito |
| --- | --- |
| Player choice | Preferências pessoais se ativas, senão os padrões do servidor. |
| Force on | Mantém a função ligada. O jogador ainda abre o mapa com M. |
| Force off | Desativa a função. O mapa aberto se fecha. |

## Exemplo de sobrevivência

1. **Global features → Minimap / World map → Player choice**.
2. **Hostile radar → Force off** · **Non-hostile radar → Player choice** · **Nearby players → Force off**.
3. **Apply**. A mudança é imediata e mantém os arquivos pessoais. Ao desbloquear, as escolhas voltam. Só afeta o DWA. Configure mapas externos separadamente.

## Outros controles

- **Terrain mapping** · **Personal pings** · **Quest markers**. Sem mapas, o registro de terreno e o radar param. O acompanhamento automático independe dos marcadores pessoais.
- [DRM](#dochi-world-atlas/dwa-drm-quests) — `questOffers` / `questActive` / `questReports` / `questTrackedOnly` / `questWorld` / `questMini` / `questDetails`. Bloquear detalhes oculta progresso, recompensas e ações.
- Novos perfis permitem escolha. Funções antigas desativadas passam para Force off. Selecione e aplique a política novamente para substituir restrições por mapa ou provedor.

## Referência do perfil

Após aplicar o exemplo, confira estes campos de `globalFeatures` no perfil ativo. Mantenha as outras configurações.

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

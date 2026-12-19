---
title: Publicar locais compartilhados
slug: dwa-places
order: 1440
description: Marque um mercado que continue visível mesmo com o chunk descarregado.
product: dochi-world-atlas
category: Locais e servidor
section: server
status: Guia de uso
version: 0.1.4
audience: Criadores e operadores
translationSource: en
translationMethod: assisted
---

## Crie Market como operador

Os locais ficam nas coordenadas X/Z dos dois mapas integrados. Marque o prédio e use um [ícone de NPC](#dochi-world-atlas/dwa-npc-icons) para o comerciante ambulante.

1. Entre na dimensão com nível de operador 2 ou superior. Use `[` ou **M → Places → Edit**. Procure **Save map** no topo.
2. Amplie e clique com o botão direito em um ponto livre. Digite Market em **Place name**, escolha a loja em **Place icon** e confira X/Z.

![A loja fica em X −8, Z 3. Unsaved changes indica que a publicação ainda está pendente.](assets/media/guides/dwa-013/shared-place-editor.mp4 "A loja fica em X −8, Z 3. Unsaved changes indica que a publicação ainda está pendente.")

## Publicar e conferir

**Save map** → **Map saved to the server for this dimension.** Reabra **M → Places** na mesma dimensão. Selecione Market e use **Ping here** no [mapa normal](#dochi-world-atlas/dwa-maps).

- Selecione o local para mudar nome ou ícone ou use **Delete**. Salve de novo. Ao fechar, você pode descartar as alterações.
- Só a dimensão atual é salva. Use um nome não vazio de até 64 caracteres. Até 128 locais por dimensão, respeitando o limite de 64 KiB do perfil inteiro.

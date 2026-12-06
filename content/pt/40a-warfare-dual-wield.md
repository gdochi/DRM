---
title: Configurar o disparo com duas armas
slug: warfare-dual-wield
order: 366
description: Equipe duas pistolas TaCZ e confira o disparo e as recargas independentes.
product: dochi-warfare
category: Integração de armas
section: integrations
status: Published
version: 0.3.4
translationSource: en
translationMethod: assisted
---

No DW 0.3.4, **Double-Handed** permite que NPCs usem pistolas TaCZ compatíveis nas duas mãos. O modo está disponível no Forge 1.20.1, NeoForge 1.21.1 e Fabric 1.21.1. Prepare um NPC do DNPC ou do CustomNPCs e siga a [instalação para seu carregador](#dochi-warfare/warfare-setup).

## 1. Equipar as mãos direita e esquerda

1. Abra o NPC com o **DW Npc Core** e ative **Gun → Double-Handed**. Deixe **Shared Set** desativado para configurar cada mão separadamente.
2. Em **R-Hand → Current**, abra **Search Gun** pela lupa e escolha uma pistola TaCZ. Repita em **L-Hand → Current**. **TaCZ Catalog** mostra as armas instaladas e **Player Inv** mostra seu inventário. Busque pelo nome ou ID, clique no ícone e depois em **Select**.
3. Confira as duas armas na prévia do NPC e clique em **Save** na barra superior.

![O controle de disparo duplo e a prévia do NPC no painel Gun](assets/media/guides/dw-034-dual-wield/gun-controls.png "Forge 1.20.1 / compilação inicial do DW 0.3.4. Confira se Double-Handed está ativo em Gun.")

![Seleção da Glock 17 do inventário para a mão esquerda](assets/media/guides/dw-034-dual-wield/search-gun.mp4 "Forge 1.20.1 / compilação inicial do DW 0.3.4. No editor atual, abra o seletor com Search Gun em L-Hand.")

![Glock 17 selecionada em Player Inv com Select disponível](assets/media/guides/dw-034-dual-wield/offhand-inventory.png "Escolha Player Inv, busque pelo nome, clique no ícone da arma e confirme em Select.")

## 2. Configurar as mãos e os conjuntos

- **Current** — Edita a arma e o dano atuais da mão selecionada.
- **Assigned** — Usa uma configuração específica. Selecione-a e clique em Assign This Preset.
- **Random at Spawn** — Sorteia uma opção válida ao surgir. A porcentagem de cada opção é calculada sobre o peso total das opções válidas.
- **Shared Set** — Salva e aplica as duas mãos como uma só configuração. O dano pode ser regulado separadamente para cada mão.

![Três opções de Random at Spawn e suas porcentagens em L-Hand](assets/media/guides/dw-034-dual-wield/left-hand-random.png "NeoForge 1.21.1 / DW 0.3.4. Os pesos 2, 1 e 1 dão 50%, 25% e 25%. As caixas servem para remover várias opções de uma vez. Clique na linha para editar.")

Com MS-Mobius Gunspack instalado, selecione um par **Mobius Scorpion Twins** compatível uma vez no seletor para equipar as duas mãos. O nome exibido depende do idioma do pacote de armas.

![A prévia do NPC mostra as duas mãos equipadas depois de selecionar um par](assets/media/guides/dw-034-dual-wield/twins-preview.png "Captura com NeoForge 1.21.1 / DW 0.3.3. Confira as duas mãos após escolher o par.")

## 3. Conferir o disparo e a recarga da esquerda

Em **Senses**, escolha a postura **Ranged** e selecione uma criatura de teste em **Targets**. Ative **Reload / Supply Ammo** em **Ammo**, salve e coloque o alvo no alcance e à vista.

![O NPC atira de frente, avança, recarrega a mão esquerda e volta a atirar](assets/media/guides/dw-034-dual-wield/dual-fire.mp4 "Forge 1.20.1 / DW 0.3.4 / CustomNPCs. Por volta de três segundos, observe a recarga da esquerda enquanto a direita continua atirando.")

![Vista frontal do NPC mirando com as duas pistolas](assets/media/guides/dw-034-dual-wield/both-hands-aim.png "A mão direita do NPC aparece no lado esquerdo da imagem.")

![O NPC mantém a arma direita apontada para frente e abaixa a esquerda](assets/media/guides/dw-034-dual-wield/left-hand-reload.png "Recarga da mão esquerda. A direita pode continuar disparando se tiver munição e se as condições de disparo forem atendidas.")

Cada mão controla seus cartuchos e seu tempo de recarga separadamente. Ative **Independent Reload Setup** para definir uma política própria para a esquerda. Com a opção desativada, ela usa a política da direita. **Combined RPM** define a cadência alvo compartilhada pelas duas mãos. O valor 0 segue a política de Fire Rate selecionada.

## Se apenas uma mão disparar

- Confira **Double-Handed**, as duas pistolas TaCZ compatíveis e **Save**. As armas de PointBlank e SuperbWarfare usam a integração normal.
- Com **Shared Set** ativo, verifique os dois espaços no conjunto selecionado. **Random at Spawn** precisa de uma opção válida.
- Confira a visibilidade, o alvo e a munição de reserva. Cada mão pode começar e terminar a recarga em um momento diferente.

[Munição e recarga](#dochi-warfare/warfare-reload-ammo) · [Integração de armas](#dochi-warfare/warfare-gun-integrations)

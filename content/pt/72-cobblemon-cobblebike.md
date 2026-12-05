---
title: Pilotar, instalar e ajustar Cobblebikes
slug: cobblemon-cobblebike
order: 569
description: Pilote uma Cobblebike, instale uma no mundo e configure desempenho e bônus de equipe.
product: drm-cobblemon-editor
section: cobblebike
category: Cobblebike
status: Guide
version: Fabric / NeoForge 0.3.3
tags:
  - cobblemon
  - cobblebike
translationSource: en
translationMethod: assisted
---

## Faça o primeiro passeio

Pegue um kit na aba **Dochi's Cobblemon Editor** do Criativo. Clique com o botão direito com o kit em um lugar aberto e seco ou pressione **V**, a tecla padrão de **Mount Cobblebike**. V procura primeiro um kit em uma das mãos, depois uma bicicleta acessível e visível a até quatro blocos e por fim um kit no inventário. Também é possível clicar com o botão direito em uma bicicleta compartilhada sem se agachar. Em caso de conflito, altere **Mount Cobblebike** nos controles.

| Tecla padrão | Ação |
| --- | --- |
| W / S | Avançar / frear enquanto avança e depois dar ré |
| A / D | Virar à esquerda ou à direita |
| Espaço | Saltar no chão se a predefinição permitir |
| Shift esquerdo | Desmontar |

Solte as teclas para continuar por inércia. O som muda com a velocidade. No Sobrevivência, colocar uma bicicleta pessoal usa um kit. Depois de desmontar, agache e clique com o botão direito na sua bicicleta para recuperar o kit. Se o recolhimento automático ocorrer com o inventário cheio, libere um espaço para recebê-lo.

![Monte uma Cobblebike de Charmander e pilote em primeira e terceira pessoa.](assets/media/guides/dce-033/cobblebike-first-ride.mp4 "DCE 0.3.3 / Minecraft 1.21.1, interface em inglês. Monte com o kit e mude a câmera.")

## Instale uma bicicleta compartilhada

1. No Criativo, coloque **Cobblebike Installer** (`dochi_cobblemon_editor:cobblebike_installer`) sobre um bloco com espaço livre e seco. Quando o holograma ciano aparecer, clique no instalador com o botão direito e a mão vazia.
2. Escolha o modelo em **Place a Cobblebike → Choose a bike**. Confira posição e direção na prévia e selecione **Place**. A direção é 0° norte, 90° leste, 180° sul ou 270° oeste.
3. Use **DCE Core** na bicicleta para abrir **Cobblebike Settings**. Ajuste a direção, **Allow players to ride** e **Allow DNPCs to ride**, e selecione **Apply**. Espere a bicicleta ficar livre para mudar a direção.
4. A cópia com Axiom ou a seleção de bloco do Criativo mantém modelo, direção e permissões. Confira esses dados após colocar a cópia.

![Confira a posição e coloque a bicicleta com o instalador.](assets/media/guides/dce-033/cobblebike-installer.mp4 "DCE 0.3.3 / Minecraft 1.21.1, interface em inglês. O modelo escolhido aparece no mundo.")

Uma bicicleta recém-instalada começa com acesso desativado para jogadores e DNPCs. Habilite e aplique a permissão desejada.

## Modelos e classes de fábrica

| Classe | Cobblebikes |
| --- | --- |
| Inicial / Default | Normal |
| Tier 1 / Touring | Dochi, Trail, Squirtle, Bulbasaur, Ditto, Jigglypuff |
| Tier 2 / Sport | Electric, Charmander, Gengar, Snorlax, Piplup |
| Tier 3 / Aero, Pursuit, Lunar | Rayquaza, Mewtwo, Lunala |

Compare Rayquaza para velocidade máxima, Mewtwo para aceleração e frenagem e Lunala para degraus e saltos maiores. A dica do kit mostra o desempenho base salvo no servidor.

## Edite e atribua uma predefinição

1. Abra **Cobblebike Editor** em `/dce` ou pelo seletor do DRM quando disponível.
2. Em **Cobblebike style**, selecione o modelo. **New preset** cria e atribui uma predefinição com o desempenho padrão. **Duplicate and assign** copia e atribui o desempenho atual e as regras de bônus da equipe. Para Normal, **Frame palette** oferece seis cores.
3. Em **Performance**, ajuste velocidade, marcha a ré, aceleração, frenagem e perda por inércia. Defina o degrau normal e **Run-up step height**, ativado ao atingir **Run-up speed**. **Hop height** controla o salto. Use **Create speed preset** para pistas rápidas ou **Create trick preset** para saltos curtos.
4. Selecione **Save** e confira a confirmação. Os modelos que compartilham a predefinição recebem os ajustes. Atribua uma cópia para personalizar um só modelo. O servidor salva em `config/dochi_rpg_maker/cobble_npc/cobblebike/performance.json`.

![Veja o desempenho padrão e as seis cores do quadro Normal.](assets/media/guides/dce-033/cobblebike-editor.png "DCE 0.3.3 / NeoForge 1.21.1, interface em inglês. O padrão tem velocidade máxima de 6,4 blocos/s e degrau normal de 0,6 bloco.")

## Aplique bônus de equipe

Em **Abilities → Add ability**, habilite uma regra e defina tipo, espécie, habilidade, quantidade mínima e se apenas Pokémon conscientes contam. Por exemplo, aplique **Top speed increase** de 10% à Electric Cobblebike com um Pokémon Elétrico na equipe. Outras regras podem aumentar aceleração ou altura de degrau.

**Restore party HP** define o alvo (equipe, Pokémon correspondentes ou líder), a porcentagem de PS máximos e o intervalo. **Only while moving** exige movimento. Salve e compare uma equipe que atende à regra com outra.

## Coloque um DNPC numa bicicleta

A pilotagem do DNPC requer **Dochi NPC** e **DRM** com a API de atores. Os comandos a seguir exigem permissão de operador de nível 2. O exemplo usa um DNPC com a tag `bike_driver` e uma bicicleta do mundo com a tag `route_bike`. Substitua as tags e coordenadas pelas do seu mundo.

```text
/cobblebike npc world @e[tag=bike_driver,limit=1] @e[tag=route_bike,limit=1] 120 64 80
/cobblebike npc via @e[tag=bike_driver,limit=1] 135 64 80
/cobblebike npc stop @e[tag=bike_driver,limit=1]
```

Ative **Allow DNPCs to ride** na bicicleta do mundo e use um DNPC livre a até 32 blocos dela. Acrescente coordenadas ao fim do primeiro comando ou use o segundo para adicionar um ponto durante o trajeto. Use até 16 pontos, todos em chunks carregados, com no máximo 128 blocos por trecho, incluindo o primeiro. Comece com um caminho contínuo no chão. Use o terceiro comando para interromper o trajeto.

## Resolva problemas de pilotagem e ajustes

| Sintoma | O que conferir |
| --- | --- |
| O kit não monta | Verifique terreno seco, espaço em volta e conflito da tecla V. |
| A bicicleta recusa o piloto | Confira permissões em **Cobblebike Settings** e se há outro ocupante. |
| Saltos ou degraus altos falham | Confira **Hop height**, velocidade de impulso e alturas de degrau. |
| O bônus não é aplicado | Confira o salvamento, se a regra está ativa e se as condições são satisfeitas. |

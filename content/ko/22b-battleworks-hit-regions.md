---
title: 부위 피격과 파괴 연출
slug: battleworks-hit-regions
order: 229
description: 몹의 머리나 팔을 따로 맞히고, 누적 피해로 모델을 바꾸거나 본을 숨기는 방법을 설명합니다.
product: mob-editor
section: combat
category: BattleWorks
status: Guide
version: 0.1.9
tags:
  - battleworks
  - hitboxes
---

## 부위 하나 설정하기

1. 몹 에디터에서 **Combat Rules → Hit Regions → Hit Detection Type → Advanced**를 고릅니다. **Add**로 머리 같은 영역 하나를 추가하고 고유한 **Region ID**를 정합니다.
2. **Center X/Y/Z**는 몹의 발 위치를 원점으로 하는 블록 단위 오프셋입니다. **Width/Height/Depth**는 박스 크기입니다. 박스는 몸 방향과 함께 회전하므로 크기가 다른 모델에 복사했다면 좌표를 다시 맞춥니다.
3. **Hit Animation Clip**에는 부위를 맞혔을 때 재생할 클립을, **Damage to Break**와 **Break Animation Clip**에는 파괴 누적 피해와 클립을 지정합니다. 누적 피해가 0이면 일반 부위 피격만 사용합니다.
4. **Replacement Model**로 파괴 후 전신 모델을 고르거나, **Model Bone**으로 숨길 부위의 루트 본을 지정합니다. **Animation Duration**이 끝나면 교체 또는 숨김을 적용합니다. DRM GeckoLib NPC에서 교체 모델에 별도 클립 파일이 필요하면 **Replacement Animation File**도 고릅니다.
5. 부위를 맞혔을 때 전투 패턴도 실행하려면 패시브 트리거 **Hit Region**에 그 영역을 지정합니다. 패턴의 대상 조건, 쿨다운과 실행 대기열이 적용됩니다.

## Tendril Host로 확인하기

`/dbw mob summon dochi_battleworks:tendril_host`로 기본 예제를 소환합니다. 좌우가 헷갈리면 몹 자신의 왼팔을 기준으로 삼습니다. 머리와 왼팔에 각각 공격을 집중해 파괴 후 외형을 비교합니다. 내장 예제는 어느 쪽을 먼저 파괴하든 두 부위의 손상을 함께 보존합니다.

근접 공격은 서버 시선, 투사체는 충돌 궤적으로 부위를 고릅니다. 호환 TaCZ가 설치된 Forge 1.20.1과 Fabric·NeoForge 1.21.1에서는 총알도 부위를 판정합니다. 범위 피해나 궤적을 알 수 없는 공격에는 일반 피해가 적용됩니다.

파괴 상태와 교체 모델은 같은 몹에 저장됩니다. 서버를 다시 열면 복원됩니다. 전투 파일을 그 몹에 다시 적용하면 부위 상태와 외형을 초기화할 수 있습니다. **Disabled**로 바꾸면 부위 정의를 보관한 채 일반 피해 판정으로 돌아갑니다. [공격을 내보내는 히트박스](#mob-editor/battleworks-hitboxes)는 별도로 설정합니다.

![Tendril Host의 부위가 파괴되자 머리 외형이 바뀝니다.](assets/media/guides/four-mods-20261129/battleworks-tendril-break.mp4 "NeoForge 1.21.1, TaCZ 연동 예시. 실제 인게임 타격 후 부위 파괴와 외형 전환을 보여 줍니다.")

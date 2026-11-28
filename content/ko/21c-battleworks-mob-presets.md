---
title: 내장 몹 소환과 프리셋 제작
slug: battleworks-mob-presets
order: 218
description: 내장 몹을 소환하고 모델, 전투 패턴, 전리품, 체력과 평상시 이동을 묶어 재사용합니다.
product: mob-editor
section: start
category: BattleWorks
status: Guide
version: 0.1.9
tags:
  - battleworks
  - presets
---

## 첫 몹 소환하기

1. 크리에이티브에서 **BattleWorks Wand**를 사용하거나 운영자로 `/dochi_battleworks`를 실행합니다. DRM을 설치했다면 편집기 선택기의 **BattleWorks → Mob Presets**도 사용할 수 있습니다.
2. **Mob Presets**에서 **Stone Gate Sentinel**을 골라 모델 미리보기와 연결된 **Battle Pattern**을 확인합니다.
3. **Summon in World**를 누릅니다. 명령으로 같은 몹을 앞쪽에 소환할 수도 있습니다. 아래 예는 바라보는 방향에서 5블록 앞입니다.
4. 실제 공격을 확인하려면 별도의 테스트 구역에서 서바이벌로 바꾸고 접근합니다. **Tendril Host**는 머리와 왼팔이 따로 파괴되는 예이고, **Lernaean Hydra**는 머리가 늘어나는 보스입니다. 명령의 프리셋 ID는 Tab으로 찾을 수 있습니다.

```text
/dbw mob summon dochi_battleworks:stone_gate_sentinel ^ ^ ^5
```

![프리셋 목록에서 모델을 확인하고 Tendril Host를 현장에 소환합니다.](assets/media/guides/four-mods-20261129/battleworks-mob-presets.mp4 "NeoForge 1.21.1, 영문 UI. 선택기에서 Mob Presets를 열고 여러 모델을 비교한 뒤 Tendril Host를 소환합니다.")

## 내 프리셋과 배치한 몹

1. **Create New**로 새 초안을 만듭니다. **Preset ID**에는 중복되지 않는 네임스페이스 ID를 넣고 **Models**, **Battle Patterns**에서 각각 하나를 고릅니다. 폴더를 연 뒤 검색하면 그 위치의 목록을 좁힙니다.
2. **Entity Type**에서 기본 **BattleWorks** 몹을 쓰거나 호환되는 DNPC가 있을 때 **Dochi NPC**를 고릅니다. 필요하면 BattleWorks 몹의 **Loot Table ID**에 서버에 등록한 전리품 테이블을 지정합니다.
3. **Stats & Movement**에서 최대 체력과 평상시 행동을 확인합니다. **Wander**는 배치 지점 주변의 이동 반경을, **Patrol**은 그 지점 기준 X,Z 좌표 목록을 사용합니다. 속도 배수는 전투 밖의 이동에 적용됩니다.
4. **Save** 후 소환합니다. 저장하지 않은 변경사항이 있으면 프리셋을 바꾸기 전에 초안 처리 여부를 묻습니다. 이미 배치한 BattleWorks 몹 한 마리만 바꾸려면 DRM **NPC Basic**에서 그 몹을 열고 **Apply to This Mob**을 사용합니다.

BattleWorks 프리셋은 `config/dochi_rpg_maker/mobs/battleworks_presets/`에 저장됩니다. [부위 피격과 파괴](#mob-editor/battleworks-hit-regions), [내 전투 파일 저장](#mob-editor/battleworks-files)도 이어서 확인할 수 있습니다.

TaCZ 전용 탄환·발사 동작과 Ashline Marshal의 총기 패턴은 Forge 1.20.1 또는 Fabric·NeoForge 1.21.1에서 호환되는 TaCZ를 함께 설치했을 때 사용합니다. 배틀 락온은 새 설치에서 꺼져 있으며 로더의 **Mods** 설정에서 켤 수 있습니다. Fabric의 모드 설정 화면은 Mod Menu에서 엽니다.

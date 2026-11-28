---
title: DCE 스포너로 풀숲 조우 만들기
slug: cobblemon-dce-spawner
order: 568
description: DCE 스포너에 야생 포켓몬이나 숨은 트레이너, 배틀 전 장면과 등장 연출을 지정합니다.
product: drm-cobblemon-editor
section: operations
category: DCE Spawner
status: Guide
version: Fabric / NeoForge 0.3.2
tags:
  - cobblemon
  - spawner
---

## 풀숲에 야생 포켓몬 등장시키기

![설치한 DCE 스포너를 열어 Encounters 탭으로 이동합니다.](assets/media/guides/four-mods-20261129/dce-spawner-encounter.mp4 "DCE 0.3.2 / NeoForge 1.21.1, 영문 UI. Encounter mode에 조우 유형을 지정합니다.")

1. 크리에이티브에서 **DCE Spawner**를 찾아 배치합니다. 새 블록 ID는 `cobble_npc_core:npc_spawner`입니다. DCE 코어를 들고 스포너를 우클릭해 엽니다.
2. **Encounters**에서 **Wild Pokémon**을 고릅니다. 두 모서리를 입력하거나 월드에서 범위를 선택합니다. 두 모서리의 블록을 포함하며, 지정 범위 안에 짧은 풀이나 키 큰 풀이 있어야 합니다.
3. 종, 최소·최대 레벨, 가중치와 한 걸음당 발동 확률을 설정합니다. **Spawn**에서 재사용 대기시간과 동시 등장 수를 확인합니다.
4. 저장한 뒤 배틀 가능한 파티를 가지고 풀숲 안의 서로 다른 블록 사이를 걸어 봅니다. 야생 포켓몬이 가까운 풀숲에 등장하고 배틀 화면에서 상대 이름, 레벨과 체력을 확인할 수 있습니다.

![이미 설정한 풀숲을 걸어 들어가 야생 꼬링크와 배틀을 시작합니다.](assets/media/guides/four-mods-20261129/dce-wild-encounter.mp4 "DCE 0.3.2 / Fabric 1.21.1, 영문 UI. 준비한 구역의 실제 진입과 배틀 시작입니다.")

![공격을 맞은 야생 꼬링크의 남은 체력 표시가 보입니다.](assets/media/guides/four-mods-20261129/dce-wild-hud.png "DCE 0.3.2 / Fabric 1.21.1 인게임 검증 화면. 공격 직후 오른쪽 위 상대 체력이 99%로 표시됩니다.")

## 숨은 트레이너와 배틀 전 연출

- **Hidden Trainer**는 [Battle Scheduler](#drm-cobblemon-editor/cobblemon-battle-scheduler)에서 발동 방식이 **Command**인 파일을 저장한 뒤 **Encounters**에서 지정합니다. 구역을 지나면 트레이너가 주변 빈 공간에 나타나고, 스케줄러 파일의 배우·파티·재대결 설정을 사용합니다.
- 조우마다 **Battle Presentation**과 **Intro Scene**을 지정할 수 있습니다. 장면 → 프레젠테이션 → 배틀 순서입니다. 숨은 트레이너는 두 항목을 스케줄러에서 각각 상속할 수 있고, 야생 포켓몬은 종별 프레젠테이션 규칙을 따를 수 있습니다.
- **Effects**에서 숨긴 스포너는 편집 권한이 있는 사람이 코어를 들면 청록색 윤곽으로 찾을 수 있습니다. 월드의 기존 DRM 스포너는 DRM을 설치한 환경에서 편집합니다.

조우 설정은 해당 월드의 `data/dce_spawner_encounters/<namespace>/<dimension>/<x>_<y>_<z>.json`에 기록됩니다. 설정 파일을 서버에서 직접 수정했으면 해당 스포너 청크를 다시 불러옵니다.

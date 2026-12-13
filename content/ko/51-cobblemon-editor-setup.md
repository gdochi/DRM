---
title: 설치와 첫 포켓몬 배틀
slug: cobblemon-editor-setup
order: 510
description: NPC에게 포켓몬 한 마리를 설정하고 플레이어와 싸우게 합니다.
product: drm-cobblemon-editor
category: 설치
section: setup
status: Draft
version: Fabric / NeoForge 0.3.4
audience: 서버 운영자와 처음 설치하는 제작자
tags:
  - setup
  - fabric
  - npc
---

## DCE 0.3.4 설치와 독립 실행

Minecraft **1.21.1 / Java 21**에서 같은 로더용 **DCE**와 **Cobblemon**을 설치합니다. Fabric은 설치한 모드가 요구하는 Fabric API를 준비하고, 설정 화면을 열려면 Mod Menu를 설치합니다. NeoForge에서는 내장 모드 목록에서 DCE 설정을 엽니다. 멀티플레이는 서버와 클라이언트의 로더 및 모드를 맞춥니다.

운영자 또는 크리에이티브에서 `/dce`를 실행하거나 크리에이티브 탭의 **DCE Core**(`dochi_cobblemon_editor:dce_core`)를 사용합니다. DCE에는 전용 코어가 들어 있습니다. 기존 DRM 스포너·아이템과 DRM을 통한 DNPC 연결에는 해당 모드를 함께 설치합니다.

코블몬 내장 트레이너는 DCE Core로 우클릭하거나 `/dce editor <target>`으로 직접 엽니다. DRM을 설치했다면 DRM Core도 사용할 수 있습니다. 수정한 파티와 규칙은 상단 **Apply**로 대상에게 적용한 뒤 시험합니다. 아래 실습은 DRM과 DNPC를 연결하는 경우입니다.

**0.3.4로 업데이트하면** 기존 트레이너의 AI 정보 인식은 기본으로 유지됩니다. 편집기와 GUI Maker의 테마를 바꾸려면 모드 설정(Mods Config)의 드롭다운에서 12종 중 하나를 선택하세요.

[DCE 스포너로 NPC·포켓몬 소환과 풀숲 조우 만들기](#drm-cobblemon-editor/cobblemon-dce-spawner) · [코블바이크 탑승·설치·성능 편집](#drm-cobblemon-editor/cobblemon-cobblebike)

![게임에서 dce 명령으로 DCE의 편집기 선택기를 엽니다.](assets/media/guides/four-mods-20261129/dce-standalone-menu.mp4 "DCE 0.3.2 / NeoForge 1.21.1, 영문 UI. DCE 코어의 편집기 선택 화면입니다.")

## 첫 트레이너 만들기

1. NPC 한 명을 배치합니다. NPC가 없다면 [DNPC 시작](#dochi-npc-core/npc-core-setup)을 먼저 봅니다.
2. DCE Core를 허공에 사용한 뒤 선택기에서 **Trainer Editor**를 엽니다.
3. 기본 파티에서 시작하거나 **Create New**로 새 문서를 만듭니다. **Battle Config → General**에서 **Trainer Battle**을 켜고 **Battle type → vs Trainer**로 둡니다.
4. **Pokemon Party**에서 포켓몬 한 마리와 레벨을 정합니다.
5. 첫 배틀은 **Singles**, 시작 방식은 **Interaction**으로 둡니다.
6. **Save As**로 `custom/first_trainer.json`을 저장합니다.
7. DRM 코어로 NPC를 우클릭해 **vs Trainer → 저장한 파일 → Apply vs Trainer**를 누릅니다. 오른쪽 **APPLIED JSON**의 파일 이름을 확인합니다.
8. 플레이어 파티에 전투 가능한 포켓몬을 넣고 양손을 비운 채 NPC에게 말을 겁니다.

![첫 트레이너의 General 설정.](assets/media/guides/cobble-029-neo1211/cobble-config.png "Battle Config → General에서 Trainer Battle과 배틀 유형을 확인합니다. 여기서 작성한 이름과 실제 NPC 이름은 Name source로 구분합니다.")

![NPC Apply에서 트레이너 파일을 실제 연결한 결과.](assets/media/guides/cobble-029-neo1211-flow/cobble-trainer-applied.png "Cobblemon Editor 0.2.9 · DRM 0.3.1 · DNPC 0.1.3 / NeoForge 1.21.1. 예제 파일 custom/guide_trainer.json을 적용해 오른쪽 vs Trainer에 guide_trainer가 표시됐습니다. 문서 저장과 NPC 연결은 별도 단계입니다.")

## 포켓몬 자체와 싸우게 하려면

**Battle type → vs Cobblemon**으로 바꾸고 종·외형·레벨을 정합니다. 다른 이름으로 저장한 뒤 NPC Apply의 **vs Cobblemon**에서 적용합니다. Pokemon Itself 유형은 라운드당 한 마리를 사용합니다.

## 저장 후 다시 Apply해야 하나요?

같은 파일에 포켓몬·레벨 등을 바꿔 **Save**했다면 다음 상호작용에 반영됩니다. 파일 이름이나 NPC 역할을 바꿨을 때는 새 파일을 다시 **Apply**합니다.

파일을 게임 밖에서 직접 바꿨다면 `/drm reload`를 사용합니다.

## 배틀이 안 열리면

| 상황 | 확인 |
| --- | --- |
| 에디터가 안 보임 | DCE와 Cobblemon의 로더가 일치하는지 확인하고 /dce 실행 |
| NPC가 반응하지 않음 | Trainer가 활성화되어 있는지, Apply했는지, 양손을 비웠는지 |
| 대화나 상점이 먼저 열림 | 해당 대화에서 go_battle로 연결하거나 다른 NPC에 적용 |
| 플레이어 파티 오류 | 싸울 수 있는 포켓몬이 파티에 있는지 |

[파티·라운드·보상 설정](#drm-cobblemon-editor/cobblemon-trainer-editor)으로 이어가세요.

## 영상으로 배틀 시작 흐름 확인하기
![적용한 트레이너의 대화에서 배틀을 선택하고 등장 연출을 거쳐 실제 배틀에 들어갑니다.](assets/media/guides/runtime-videos-20261106/trainer-battle-start.mp4 "Cobblemon Editor 0.2.9 · DRM 0.3.1 · DNPC 0.1.3 · Cobblemon 1.8.4 / NeoForge 1.21.1, 영어 UI. 미리 적용한 예제의 대화 → go_battle → 연출 → 배틀 화면입니다.")

첫 배틀이 열리면 [배지 보상 만들기](#drm-cobblemon-editor/cobblemon-badges)로 체육관의 목표를 추가해 보세요.

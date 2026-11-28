---
title: 이름 목록과 내장 포즈
slug: npc-core-names-poses
order: 1511
description: 개체 이름, 새 NPC의 공용 이름 목록, 동작별 포즈와 일정 포즈를 설정합니다.
product: dochi-npc-core
section: editor
category: NPC Core
status: Guide
version: 0.1.6
tags:
  - dnpc
  - animation
---

## 이름을 고르고 공용 목록을 관리하기

- 배치한 NPC는 **Identity → Name**에 직접 입력하거나 이름 옆 🔍에서 언어 목록과 이름을 고릅니다. 고른 이름은 **Save to NPC**로 저장합니다. **Title**은 별도로 입력합니다.
- 새 NPC의 무작위 이름을 관리하려면 DNPC 코어를 허공에 사용해 공용 설정을 열고 **Name pools**로 이동합니다. 언어별 목록을 추가·삭제·편집하고 **Apply**로 저장합니다. 자동 이름 정책에서 언어를 지정하거나 인터페이스 언어를 따라가게 할 수 있습니다. 이미 배치된 NPC의 이름은 보존됩니다.
- **Appearance & Model**의 로컬 PNG 선택기에서는 폴더를 먼저 열고 현재 폴더 안에서 찾습니다. 위쪽 경로를 눌러 상위 폴더로 돌아갑니다. GeckoLib 형상과 애니메이션은 각 선택기에서 고릅니다. 호환되는 Cobblemon이 있는 Forge 1.20.1 또는 Fabric·NeoForge 1.21.1에서는 Pokémon 종 검색도 사용할 수 있습니다.

## 포즈를 동작에 연결하기

1. 인간형 NPC의 **Animation**에서 바꿀 행을 고릅니다. 예를 들어 대기 행의 **Global default**를 눌러 **Sit**을 찾습니다. 검색과 재생 방식 필터로 목록을 좁힐 수 있습니다. **Crawl**, **Lie Down**, **Hug**, 세 가지 춤도 내장되어 있습니다.
2. **Save to NPC**로 저장한 뒤 대기 중인 NPC를 확인합니다. 전역 동작 설정을 다시 사용하려면 해당 행을 **Global default**로 돌립니다. **Use default poses**는 개별 설정이 없는 동작에 전역 포즈를 사용할지 정합니다.
3. 특정 시간대에만 적용하려면 **Schedule**의 시간대와 활동을 고른 뒤 해당 활동의 포즈 선택기에서 지정합니다. 활동의 기본값은 NPC의 동작 설정을 상속합니다. GeckoLib 외형의 **Animation**에는 선택한 애니메이션 파일의 클립 설정이 표시됩니다.

[일정과 이동](#dochi-npc-core/npc-core-schedules)에서 시간대 추가와 저장을 확인할 수 있습니다.

![Idle에서 Sit을 검색해 선택하고 NPC 미리보기에서 앉은 자세를 확인합니다.](assets/media/guides/four-mods-20261129/dnpc-pose-picker.mp4 "DNPC 0.1.6 / NeoForge 1.21.1, 영문 UI. Animation에서 Idle 포즈를 선택한 초안입니다.")

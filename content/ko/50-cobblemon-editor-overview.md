---
title: 포켓몬 NPC 만들기
slug: cobblemon-editor-overview
order: 500
description: 트레이너·포켓마트·간호순·스타터 NPC 중 만들고 싶은 역할을 고릅니다.
product: drm-cobblemon-editor
category: 개요
section: overview
status: Draft
version: Fabric / NeoForge 0.3.4
audience: 코블몬 NPC와 관련 런타임을 제작하는 사용자
tags:
  - cobblemon
  - customnpcs
  - overview
---

## 새 기능으로 시작하기

운영자 또는 크리에이티브에서 `/dce`를 실행하거나 크리에이티브 탭의 **DCE Core**(`dochi_cobblemon_editor:dce_core`)를 사용합니다. DCE에는 전용 코어가 들어 있습니다. 기존 DRM 스포너·아이템과 DRM을 통한 DNPC 연결에는 해당 모드를 함께 설치합니다.

0.3.4에서는 트레이너의 라운드마다 AI가 상대 정보를 얼마나 알 수 있는지 정할 수 있습니다. 편집기 설정과 GUI Maker에는 코블몬풍을 비롯한 텍스처 테마 8종이 추가됐습니다.

- [최신 설치 안내](#drm-cobblemon-editor/cobblemon-editor-setup)
- [DCE 스포너로 NPC·포켓몬 소환과 풀숲 조우 만들기](#drm-cobblemon-editor/cobblemon-dce-spawner)
- [코블바이크 탑승·설치·성능 편집](#drm-cobblemon-editor/cobblemon-cobblebike)
- [코블폰 연락처와 통화](#drm-cobblemon-editor/cobblemon-phone)
- [코블볼 디자인 템플릿 저장하기](#drm-cobblemon-editor/cobblemon-pokeball-editor)
- [포켓몬 인도와 외부 퀘스트](#drm-cobblemon-editor/cobblemon-trainer-quests)
- [AI와 배틀 규칙](#drm-cobblemon-editor/cobblemon-battle-rules)

기존 자료 중 [배지 만들기](#drm-cobblemon-editor/cobblemon-badges)와 [획득 연출](#drm-cobblemon-editor/cobblemon-badge-presentations)은 각 기능 가이드에 있습니다.

![게임에서 dce 명령으로 DCE의 편집기 선택기를 엽니다.](assets/media/guides/four-mods-20261129/dce-standalone-menu.mp4 "DCE 0.3.2 / NeoForge 1.21.1, 영문 UI. DCE 코어의 편집기 선택 화면입니다.")

## 어떤 NPC를 만들까요?

| 만들 것 | 사용할 도구 |
| --- | --- |
| 포켓몬 파티로 싸우는 트레이너 | **Cobblemon Editor → Trainer** |
| 포켓몬 한 마리가 직접 싸우는 NPC | **Cobblemon Editor → Pokemon Itself** |
| 포켓몬 판매·교환·경매 | **PokéMart Editor** |
| 파티 치료 | **Nurse Joy Editor** |
| 처음 받을 포켓몬 선택 | **Starter Selector Editor** |
| 배틀 시작 전 등장 장면 | **Battle Presentation Maker** |

도구는 DRM 코어로 허공을 우클릭한 뒤 **Add-on**에서 엽니다. NPC는 DNPC 또는 CustomNPCs로 만듭니다.

![트레이너가 사용할 포켓몬 파티의 실제 편집 화면.](assets/media/guides/cobble-029-neo1211/cobble-party.png "포켓몬 한 마리의 종·레벨부터 정하고, 배틀 설정을 붙인 뒤 NPC에 적용합니다. 0.2.9 / NeoForge 1.21.1 영문 화면.")

## 첫 트레이너부터 만들기

[설치와 첫 배틀](#drm-cobblemon-editor/cobblemon-editor-setup)을 따라 포켓몬 한 마리를 가진 트레이너를 만듭니다. 저장한 뒤 NPC에 적용하고, 양손을 비운 채 말을 걸면 배틀을 시작합니다.

이후 [파티와 라운드](#drm-cobblemon-editor/cobblemon-trainer-editor), [AI와 기믹](#drm-cobblemon-editor/cobblemon-trainer-ai-party-items), [배틀 규칙](#drm-cobblemon-editor/cobblemon-battle-rules)을 정할 수 있습니다.

## 대화와 보상을 붙이기

배틀 전에 인사말을 넣거나, 승리 후 대화가 끝나면 보상을 주도록 만들 수 있습니다. [조건과 배틀 후 액션](#drm-cobblemon-editor/cobblemon-conditions-rewards-pokemon)에서 설정합니다.

한 번 이긴 플레이어의 재대전 가능 여부와 대기 시간은 [조우와 재대전](#drm-cobblemon-editor/cobblemon-encounters-rematches)에서 정합니다.

## 여러 기능을 한 NPC에 넣을 때

양손을 비운 우클릭으로 대화·상점이 먼저 열릴 수 있습니다. 전투로 연결할 대화에는 **go_battle** 액션을 넣습니다. 다른 역할도 적용되어 전용 화면이 안 열리면 **Shift+우클릭**으로 접근합니다.

처음 만든 역할은 각각 다른 NPC에 적용하면 어떤 화면이 열리는지 알기 쉽습니다.

## 지원 환경과 설치

Minecraft **1.21.1 / Java 21**에서 같은 로더용 **DCE**와 **Cobblemon**을 설치합니다. Fabric은 설치한 모드가 요구하는 Fabric API를 준비하고, 설정 화면을 열려면 Mod Menu를 설치합니다. NeoForge에서는 내장 모드 목록에서 DCE 설정을 엽니다. 멀티플레이는 서버와 클라이언트의 로더 및 모드를 맞춥니다.

[최신 설치 안내](#drm-cobblemon-editor/cobblemon-editor-setup)

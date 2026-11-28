---
title: 커스텀 포켓볼 만들기
slug: cobblemon-pokeball-editor
order: 572
description: 포켓볼의 투척 모델과 인벤토리 아이콘을 편집하고 새 아이템으로 등록합니다.
product: drm-cobblemon-editor
section: operations
category: Poké Ball Editor
status: Guide
version: Fabric / NeoForge 0.3.2
tags:
  - cobblemon
  - pokeball
---

## 외형 초안 만들기

1. `/dce`에서 **Poké Ball Editor**를 열고 **Base ball**을 고릅니다. **Templates**의 내장 디자인을 열거나 **Create New**로 시작합니다.
2. 투척할 때 쓰는 텍스처와 인벤토리 아이콘을 각각 지정합니다. 리소스팩의 텍스처를 쓰거나 편집기의 색상과 페인팅 도구로 변경합니다. 중앙 미리보기에서 던지는 형태와 아이콘을 각각 확인합니다.
3. **Save As**로 서버에 디자인 파일을 저장합니다. 나중에 **Templates → Load**로 불러와 수정할 수 있습니다. 기본 볼의 외형을 바꾸려면 그 볼을 선택한 상태에서 적용 버튼을 사용합니다.

![포켓볼 에디터의 투척 모델, 인벤토리 아이콘과 디자인 목록이 보입니다.](assets/media/guides/four-mods-20261129/dce-pokeball-editor.png "DCE 0.3.2 / NeoForge 1.21.1, 영문 UI. 텍스처 두 가지와 등록 전 미리보기를 확인할 수 있습니다.")

## 별도 포켓볼 아이템 등록하기

1. **Registered items**에서 신규 ID를 정합니다. 예를 들어 `dochi_cobblemon_editor:harbor_ball`을 사용할 수 있습니다. **Register current design**으로 현재 외형과 기본 볼을 등록 대기 상태로 저장합니다.
2. 싱글플레이는 게임을 완전히 재시작하고, 전용 서버에서는 서버와 접속 클라이언트의 재시작 후 등록 상태를 확인합니다. **Registered items**에서 새 볼을 열고, 테스트 인벤토리의 아이콘과 투척 외형을 각각 확인합니다. 전용 서버에서는 재시작 전에 서버의 `config/dochi_cobblemon_editor/pokeball_items.json` 등록 정의를 각 클라이언트의 같은 경로에 배포합니다.
3. **Crafting Recipe**에서 커스텀 레시피를 켜고 모양 있음 또는 모양 없음, 재료와 결과 개수를 지정한 뒤 월드에 적용할 수 있습니다.

[설치와 운영자 도구](#drm-cobblemon-editor/cobblemon-editor-setup)

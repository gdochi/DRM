---
title: 코블볼 디자인 템플릿 저장하기
slug: cobblemon-pokeball-editor
order: 572
description: 포켓볼의 투척 모델과 인벤토리 아이콘을 편집하고 디자인을 템플릿으로 저장합니다.
product: drm-cobblemon-editor
section: operations
category: Poké Ball Editor
status: Guide
version: Fabric / NeoForge 0.3.3
tags:
  - cobblemon
  - pokeball
---

## 디자인을 만들고 다시 열기

1. `/dce`에서 **Poké Ball Editor**를 엽니다. **Templates**에서 기본 볼, 내장 프리셋 8종 또는 저장한 디자인을 선택하고 **Open template**을 누릅니다.
2. 브러시·지우개·스포이드로 투척 모델의 표면을 편집합니다. 우클릭 드래그로 모델을 돌리고 휠로 확대합니다. **Open Lid**로 덮개를 열어 닫혀 있을 때 가려지는 부분을 확인합니다.
3. **Thrown ball texture**와 **Inventory and slot texture**에 리소스팩 PNG를 각각 지정할 수 있습니다. `namespace:textures/file.png` 형식의 리소스 ID를 입력하고 3D 모델과 **Inventory preview**를 따로 확인합니다. 리소스팩을 사용하는 디자인을 다른 제작자와 열어 보려면 같은 리소스팩을 적용합니다.
4. 처음 저장할 때 **Save As**로 이름을 붙입니다. 수정할 때는 **Load** 또는 **Templates**에서 다시 열고 **Save**를 누릅니다. 다른 제작자가 같은 파일을 먼저 수정했다면 다시 불러오거나 **Save As**로 별도 사본을 만듭니다.

![덮개를 연 도치 볼의 투척 모델과 인벤토리 아이콘 미리보기.](assets/media/guides/dce-033/cobbleball-editor.png "DCE 0.3.3 / NeoForge 1.21.1 영문 UI. 왼쪽은 인벤토리 아이콘, 중앙은 투척 모델입니다.")

![도치 볼 프리셋을 열고 모델을 돌려 본 뒤 새 템플릿으로 저장합니다.](assets/media/guides/dce-033/cobbleball-template-workflow.mp4 "DCE 0.3.3 / NeoForge 1.21.1 인게임 영상. Templates에서 Dochi Ball을 고르고, 덮개를 열어 확인한 뒤 Save As로 저장합니다.")

## 서버 저장 위치와 게임 적용 범위

템플릿 JSON은 서버의 `config/dochi_rpg_maker/cobblemon/pokeball_designs/designs/`에 저장됩니다. 저장·삭제에는 편집기 권한이 필요하며 **Templates**에서는 서버에 저장한 파일만 삭제할 수 있습니다.

두 로더의 0.3.3에서는 템플릿 저장·불러오기와 미리보기를 지원합니다. 템플릿을 저장해도 Cobblemon 기본 볼의 인벤토리·투척 외형이나 조합법은 바뀌지 않으며 새 아이템도 등록되지 않습니다. 이전 버전에서 등록한 커스텀 볼을 사용하는 월드라면 업데이트할 때 `config/dochi_cobblemon_editor/pokeball_items.json`도 함께 보관합니다.

[설치와 운영자 도구](#drm-cobblemon-editor/cobblemon-editor-setup)

---
title: 코블폰 연락처와 통화
slug: cobblemon-phone
order: 555
description: 트레이너와 번호를 교환하고 통화하며 NPC별·월드 공용 전화 정책을 설정합니다.
product: drm-cobblemon-editor
section: trainer
category: Cobblephone
status: Guide
version: Fabric / NeoForge 0.3.3
tags:
  - cobblemon
  - cobblephone
---

## 코블폰 제작하기

제작대에서 아래 순서로 놓습니다. I는 철 조각, C는 구리 주괴, G는 유리판, R은 레드스톤입니다.

```text
ICI
GRG
ICI
```

아무 코블폰과 아래 염료 한 개를 조합하면 외형을 바꿀 수 있습니다. 연락처와 통화 기록은 플레이어에게 저장되어 기기를 바꾸거나 잃어버려도 유지됩니다.

| 외형 | 염료 |
| --- | --- |
| 도치 | 갈색 |
| 피카츄 | 노란색 |
| 이브이 | 주황색 |
| 팬텀 | 보라색 |
| 잠만보 | 청록색 |
| 파이리 | 빨간색 |
| 꼬부기 | 하늘색 |
| 이상해씨 | 연두색 |
| 메타몽 | 자홍색 |
| 푸린 | 분홍색 |
| 팽도리 | 파란색 |

## 플레이어로 번호를 교환하기

1. 코블폰을 주 손에 들고 우클릭합니다. 기본 아이템 ID는 `dochi_cobblemon_editor:cobblephone`입니다. 소지 중 `/cobblephone`으로도 열 수 있습니다.
2. 제작자가 연결한 NPC와 대화하고 번호 교환 선택지를 고릅니다. Radical Cobblemon Trainers 또는 코블몬 내장 트레이너에게는 코블폰을 들고 웅크린 채 우클릭합니다. 서버 정책에 따라 즉시 저장되거나 대화·승리 조건이 적용됩니다.
3. 폰의 연락처에서 상대를 선택하고 통화합니다. 수신 표시가 뜨면 폰을 열어 받거나 거절합니다. 20초 동안 응답하지 않으면 부재중 기록에 남습니다. 재대결은 연락처의 안내를 보고 실제 트레이너에게 갑니다.

연락처는 검색하거나 즐겨찾기에 추가할 수 있습니다. 통화 기록에서 부재중 전화를 선택하면 다시 걸 수 있습니다. **Settings**에서 **Silent mode**와 **Casual calls**를 조정합니다. 파티 정보는 트레이너가 공개를 허용한 경우에 표시됩니다.

![코블폰을 가진 상태에서 연락처 화면을 엽니다.](assets/media/guides/four-mods-20261129/dce-cobblephone.mp4 "DCE 0.3.2 / NeoForge 1.21.1, 영문 UI. 연락처를 추가하기 전의 플레이어 화면입니다.")

## 제작자와 서버 운영자 설정

- **Cobblephone Editor**에서 첫 대화 노드, 트레이너 대사와 답변을 만든 뒤 답변마다 다음 노드나 통화 종료를 연결합니다. 저장 후 트레이너의 코블폰 연락처에서 일반·재대결·스토리 통화용 파일을 지정하고 적용합니다.
- NPC에 적용할 때는 **Cobblephone settings**에서 연락처를 활성화하고 이름·만나는 곳·소개를 입력합니다. 통화 JSON은 서버의 `config/dochi_rpg_maker/cobble_npc/phone/`에 저장됩니다.
- 대화 선택지에서 번호를 등록하려면 번호 교환 액션 `cobble_npc:phone_register`를 연결합니다. 별도 수락 화면 없이 그 선택지에서 등록합니다. 스토리 전화는 연락처가 등록된 뒤 대화의 전화 예약 액션 `cobble_npc:phone_call`로 보냅니다.
- 월드에서 **Mods Config → Cobblephone → Trainer Phone Settings**를 열면 RCT·코블몬 트레이너를 검색하고 번호 교환 방식, 첫 전화 조건·지연, 최소 간격과 시간대를 설정할 수 있습니다. 개별 코블몬 NPC의 설정이 같은 클래스의 기본값보다 우선합니다.
- 월드의 전체 수신을 끄면 외부 트레이너의 대기 중인 전화와 울리는 전화가 취소됩니다. 저장된 연락처로 발신할 수 있습니다. 일상 전화는 플레이어도 허용해야 합니다.

같은 **Cobblephone** 탭에서 관리자가 아이템 테마, DRM UI 또는 리소스팩 커스텀 스킨을 월드에 적용할 수 있습니다. RCT 연락처는 트레이너 ID를 따라가고, 코블몬 내장 트레이너의 연락처와 전적은 NPC 개체별로 저장됩니다. 수신 시간대의 시작과 종료를 같게 설정하면 하루 종일 전화를 받을 수 있습니다.

코블폰 아이템의 현재 네임스페이스는 `dochi_cobblemon_editor`입니다. 통화 프로필과 대화 액션의 기존 `cobble_npc` 식별자는 각 기능의 저장 형식으로 유지됩니다. [DCE 설치와 편집기](#drm-cobblemon-editor/cobblemon-editor-setup)

![Trainer Phone Settings에서 트레이너의 첫 전화와 수신 시간대를 편집합니다.](assets/media/guides/four-mods-20261129/dce-trainer-phone-settings.png "DCE 0.3.2 / Fabric 1.21.1 영문 UI. 개별 트레이너를 고르고 Incoming Calls의 지연 범위와 시간대를 조정합니다.")

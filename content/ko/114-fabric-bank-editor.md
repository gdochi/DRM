---
title: 은행과 정기예금 만들기
slug: bank-editor
order: 86
description: 은행 정책과 여러 창구를 연결하고 이자, 통화, 입출금 및 예금 상품을 설정합니다.
product: core-fabric
section: currency-editor
category: Bank Editor
status: Guide
version: 0.3.4
tags:
  - bank
  - currency
---

## 은행을 저장하고 NPC에 연결하기

1. DRM **Bank Editor**를 열고 **Bank policy**에서 이름, 사용 여부, 통화별 예금 한도를 정합니다. 이자 없는 보관만 제공하려면 **Interest on basic accounts**를 끕니다.
2. **Shared currencies**에서 받는 통화를 켭니다. 활성화된 DRM 통화와 직접 정의한 복수 권종 통화를 쓸 수 있습니다. 연동이 설치된 경우 CobbleDollars도 선택할 수 있습니다. Create: Numismatics의 Spur는 Forge 1.20.1과 NeoForge 1.21.1에서 선택 연동입니다. 여기서 저장한 통화 목록은 모든 은행 정책과 창구에서 공유합니다.
3. 정책을 **Save**로 저장하고 NPC를 겨냥해 **NPC Apply → Bank**에서 해당 파일을 선택·적용합니다. **Bank Editor**를 NPC 대상으로 연 경우 **Apply to NPC**를 사용할 수 있습니다. 별도 대화 선택지로 열려면 **Go Bank** 액션을 추가합니다. 이 액션은 현재 대화 상대에게 연결한 은행을 열어 줍니다.
4. 플레이어로 대화하거나 창구를 사용해 통화 하나를 고릅니다. 금액을 적고 서버의 거래 내용을 확인한 뒤 입금이나 출금을 확정합니다. 같은 은행 정책을 쓰는 두 창구에서 동일 플레이어의 잔액이 이어집니다.

![플레이어 은행 화면에서 입금 전에 금액과 거래 후 잔액을 확인합니다.](assets/media/guides/four-mods-20261129/drm-player-bank-quote.png "DRM 0.3.2 / Fabric 26.3 영문 UI. Review transaction이 표시한 내용을 읽고 Confirm으로 입금합니다.")

## 이자와 상품 설정

- **Real ticks**는 서버의 진행 틱을 셉니다. **World ticks**는 월드 시간이므로 수면과 시간 앞당기기가 계산에 반영됩니다. 서버가 멈추거나 일시 정지된 동안에는 어느 쪽도 진행하지 않습니다.
- **Term deposits**에서 예금 상품의 통화, 기간 길이와 횟수, 고정 이율, 단리·복리, 조기 해지 조건을 설정합니다. 플레이어는 은행 잔액으로 가입하고 해지 금액은 은행 잔액으로 돌아옵니다. 만기 전에는 이자 인정, 양의 이자 포기, 만기까지 잠금 중 설정한 조건이 적용됩니다.
- DNPC 관계를 이율에 반영하려면 **Relation interest**에 관계 그룹과 점수 구간을 지정합니다. 기본 계좌는 양의 이자 또는 감가를 설정할 수 있습니다. 처음에는 낮은 금액으로 두 창구와 조기 해지를 시험합니다.

은행 정책은 `config/dochi_rpg_maker/banks/definitions/`, 공용 통화 목록은 `config/dochi_rpg_maker/banks/settings.json`에 저장됩니다. 플레이어 잔액과 예금 계약은 은행 정책 파일과 별도로 보관됩니다. 창구 모양은 **GUI Maker**의 **Bank** 레이아웃에서 편집합니다. [통화 만들기](#core-fabric/currency-editor)

![은행 정책에서 정기예금 탭으로 이동해 기간과 이율, 조기 해지 조건을 확인합니다.](assets/media/guides/four-mods-20261129/drm-bank-editor.mp4 "DRM 0.3.4 / NeoForge 1.21.1, 영문 UI. Bank Editor의 내장 예금 상품을 보여 줍니다.")

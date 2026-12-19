---
title: 엔티티 PNG 교체와 코블몬
slug: dwa-textures
order: 1425
description: 돼지 그림을 교체하고 모드별 기본값과 폼·이로치 그림을 지정합니다.
product: dochi-world-atlas
category: 지도 꾸미기와 레이더
section: display
status: 사용 안내
version: 0.1.4
audience: 플레이어와 제작자
---

## 돼지 아이콘 하나 바꿔 보기

1. 리소스팩에 정사각형 투명 PNG를 넣습니다. 예시 경로는 `assets/pack/textures/pig.png`입니다. 서버가 공유하는 건 경로뿐이므로 각 클라이언트에서 팩을 켭니다.
2. **M** → 돼지에 마우스를 올려 ID를 확인합니다. 다음으로 **O → Entities → Edit entity textures**를 엽니다.
3. **Entity ID** → `minecraft:pig` · **Texture PNG path** → `pack:textures/pig.png`. 미리보기에서 그림을 확인하고 **Select → Apply** 순서로 저장합니다. **Auto mob icons** 또는 **PNG or symbol**로 확인하세요.

두 지도는 최대 128개 ID 목록을 공유합니다. 저장 목록이나 **Next entry**로 항목을 찾아 **Delete → Apply**하면 지정이 해제됩니다. 경로는 소문자로 쓰고 `..`는 넣지 마세요.

## 리소스팩 경로

`assets/dochi_world_atlas/textures/radar/`

| 대상 | 상대 경로 |
| --- | --- |
| `example:forest/deer` | `example/forest/deer.png` |
| 모드 공통 | `example/_default.png` |
| 내장 소 그림 | `species/minecraft/cow.png` |
| `cobblemon:pokemon/eevee` | `cobblemon/pokemon/eevee.png` |

## Cobblemon

Cobblemon을 설치하고 월드맵에서 포켓몬 위에 마우스를 올리면 도감 번호와 설정 키가 나옵니다. 종별 키가 공통 키보다 우선합니다. 공통 키는 `cobblemon:pokemon`입니다.

이로치 폼 검색 순서 — `species_form_shiny.png` → `species_form.png` → `species_shiny.png` → `species.png`.

species와 form을 실제 소문자 이름으로 바꾸고 공백은 밑줄로 씁니다. 일반 폼은 생략합니다. DWA에는 포켓몬 그림이 포함되지 않습니다. 그림이 없으면 주 타입과 종 이름을 표시하고 이로치에는 금색 별이 붙습니다.

예를 들어 이브이는 `eevee_shiny.png`와 `eevee.png`로 구분합니다. 추가 종 `addon:example`은 `addon/example.png`를 씁니다. `assets/cobblemon/textures/gui/pokemon/`와 `assets/cobblemon/textures/sprites/`에서도 같은 이름을 찾습니다.

## 데이터팩 필터

`data/dochi_world_atlas/tags/entity_type/radar/` 아래에 둡니다. Forge 1.20.1에서는 폴더명이 `entity_types`입니다.

`hide.json`(숨김)이 우선합니다. `include.json`은 추가, `friendly.json`은 비적대, `hostile.json`은 적대, `icon_only.json`은 아이콘 전용으로 지정합니다. 투명 상태나 서버 NPC 숨김을 해제하지 않습니다. 아래는 선택 모드 개체를 include 목록에 추가하는 예입니다.

```json
{"values":[{"id":"example:forest/deer","required":false}]}
```

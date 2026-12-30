---
title: 프로필 이전과 문제 해결
slug: dwa-files
order: 1455
description: 서버 프로필과 내 핑·탐험 기록·그림 파일을 찾고 저장 충돌을 해결합니다.
product: dochi-world-atlas
category: 공유 장소와 서버 운영
section: server
status: 사용 안내
version: 0.1.4
audience: 제작자와 서버 운영자
---

## 백업할 파일 찾기

| 위치 | 경로 | 내용 |
| --- | --- | --- |
| 서버 | `config/dochi_world_atlas/default.json` | 첫 프로필, 설정과 차원별 공유 장소 |
| 서버 | `config/dochi_world_atlas/active.txt` | 현재 적용 중인 JSON 파일명 |
| 클라이언트 | `config/dochi_world_atlas/client/display.json` | 개인 표시 설정 |
| 클라이언트 | `config/dochi_world_atlas/client/pings/` | 저장한 핑과 안내 대상 |
| 클라이언트 | `dochi_world_atlas_cache/` | 탐험 지형 |
| DRM | `config/dochi_rpg_maker/assets/textures/icons/` | 서버 PNG와 내장 아이콘 폴더 `nikoichu/` |

프로필 폴더 전체와 DRM 에셋, 월드를 함께 백업하세요. 개별 NPC 설정은 개체에 저장됩니다. 개인 핑과 지형은 계정, 서버 주소 또는 싱글 월드 폴더, 차원별로 나뉩니다.

## MapIcon에서 이전하기

새 폴더가 없을 때만 각각의 예전 폴더를 그 자리에서 사용합니다. 빈 폴더를 먼저 만들면 기존 기록이 가려질 수 있습니다.

- `config/dochi_mapicon_integration/` → `config/dochi_world_atlas/`
- `dochi_mapicon_cache/` → `dochi_world_atlas_cache/` · 예전 `.dmi`도 읽고 새 `.dwa`를 우선합니다.
- 키 바인딩, 개별 NPC 데이터와 기존 팩 경로는 유지됩니다. 새 리소스팩과 데이터팩은 `dochi_world_atlas` 네임스페이스를 사용합니다. Java API 애드온은 패키지를 `net.dochi.worldatlas`로 바꾸고 다시 빌드하세요.

서버 주소의 대소문자와 기본 포트 `25565`의 생략 여부는 구분하지 않습니다. 다른 포트는 별도 저장소를 씁니다. 새 경로에 없는 지형 조각이 이전 주소 표기의 캐시에 있으면 복사해 쓰고 원본은 남깁니다.

## 프로필 선택과 충돌 복구

**Load**는 편집할 파일만 엽니다. **Save and apply**와 **Save as and apply** 모두 서버의 활성 프로필을 바꿉니다. **Active**를 확인하세요. 다른 운영자가 먼저 프로필이나 NPC를 바꿨다면 수정할 내용을 따로 적은 뒤 **Reload saved settings**를 누르세요. 미저장 초안이 사라지므로 NPC를 다시 선택하고 필요한 값만 재적용합니다.

NPC 아이콘 저장에 실패하면 서버는 이전 프로필을 유지합니다. 다시 저장하기 전에 활성 파일명을 확인하세요. 한 프로필은 64KiB 안에서 JSON 규칙을 최대 128개까지 저장하며, 최대 64개 차원의 지도를 담을 수 있습니다.

## 증상별 점검

- **Forge 1.20.1** — 장소가 많은 지도는 저장 요청을 나눠 보냅니다. 클라이언트와 서버 모두 0.1.4로 교체하세요.
- 읽을 수 없는 핑 파일은 다음 저장 시 `.bak` 사본을 남깁니다.
- **M / O** — 키 충돌, 서버와 클라이언트 JAR, [서버 정책](#dochi-world-atlas/dwa-policy) 순으로 확인하세요. 두 지도를 모두 끄면 지형 수집도 멈춥니다.
- **PNG** — [DRM NPC](#dochi-world-atlas/dwa-npc-icons)용 `vendor.png`를 위 서버 icons 폴더에 넣고 **External images**에서 고르거나 `dochi_rpg_maker:textures/icons/vendor.png`를 입력합니다. 정적 PNG는 32×32 또는 64×64를 권장하며 최대 1024×1024입니다. 리소스팩에서 같은 ID의 그림을 교체했다면 팩을 다시 불러오세요.
- 월드 초기화 후 예전 지형이 남을 때 — 같은 주소를 재사용하면 이전 지형이 보일 수 있습니다. 게임을 종료하고 사용 중인 지형 캐시를 백업한 뒤 다른 곳에 옮깁니다. 새 지도를 확인할 때까지 원본을 보관하세요.
- `recovered.json` — 서버 로그를 보고 손상된 프로필의 복사본을 고칩니다. 64KiB 제한과 그림 경로를 확인한 뒤 저장·적용하세요.

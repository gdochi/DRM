---
title: 차량을 움직이고 승무원 태우기
slug: expanded-overview
order: 310
description: DWE로 차량 AI·무장·운전수·포수를 설정합니다.
product: dochi-warfare-expanded
category: 시작하기
section: overview
status: Draft
version: 0.3.5
audience: 제작자와 서버 운영자
---

## 무엇을 설치하나요?

DWE는 **DW에 추가하는 차량 기능 모드**입니다. 지원하는 SuperbWarfare 차량을 움직이고 무장을 사용하거나 NPC를 운전수·포수로 태울 수 있습니다.

| 항목 | 필요 조건 |
| --- | --- |
| Minecraft / 로더 | Forge 1.20.1, NeoForge 1.21.1 또는 Fabric 1.21.1 |
| DW와 DWE | DWE 0.3.5와 호환 DW를 서버·클라이언트에 함께 설치. 두 모드의 버전 번호가 같아야 하는 조건은 없음 |
| SuperbWarfare | 목표 로더용 빌드 설치. Forge 0.8.9 / 0.8.9.1 / 0.8.9.2, NeoForge 0.8.9.1 / 0.8.9.2. Fabric은 0.8.9.2 조합의 실행 확인 이력 있음 |
| NPC 승무원 | DNPC 또는 CustomNPCs |
| DRM | 선택 |

DW의 TACZ·Player Animator도 필요합니다. [DW 설치](#dochi-warfare/warfare-setup)를 함께 확인하세요.


이 안내는 DWE **0.3.5** 기준입니다. DW는 필수 코어이며 실제 사용하는 API의 호환성을 시작할 때 검사합니다. 특정 DW 버전 번호를 DWE와 맞추도록 강제하지 않습니다. 촬영·실행에 사용한 버전은 모든 조합의 최소 요구 버전을 뜻하지 않습니다.

**타임라인 에디터 열기:** DW Npc Core를 들고 블록·엔티티를 겨누지 않은 채 공중을 우클릭하면 독립 편집기 선택창이 열립니다. DRM이 있으면 DRM 편집기 선택 화면에서도 Gimmick Editor를 엽니다. [새 GUI 튜토리얼](#dochi-warfare-expanded/expanded-support-timeline)에서 화면·배치·시간·중심점을 순서대로 익히세요.

![실제 M1A2 차량을 대상으로 연 DWE 차량 편집기의 Overview.](assets/media/guides/warfare-expanded-031-neo1211/dwe-ai.png "DWE·DW 0.3.1 / SuperbWarfare 0.8.9.1 / NeoForge 1.21.1. NPC 편집창과 항목이 다릅니다. 왼쪽 AI·Targets·Weapons·Gimmicks·Crew에서 설정하고, 오른쪽 위 AI enabled로 작동 여부를 정합니다. 현재 예제는 OFF입니다.")

DWE 0.3.5에서는 [차량 지원 단계에서 무장별로 사용 여부](#dochi-warfare-expanded/expanded-support-actions)를 고를 수 있습니다. [전술 명령](#dochi-warfare-expanded/expanded-tactical-orders)을 쓰는 무전기와 태블릿에는 같은 대기시간 그룹의 음영과 남은 시간이 표시됩니다.

## 첫 차량 설정하기

1. 지원 차량을 배치합니다.
2. **DW Npc Core**로 차량을 우클릭합니다.
3. 차량 AI를 켜고 이동 방식·돌아올 위치·활동 범위를 정합니다.
4. 사용할 무장과 공격 대상을 정합니다.
5. **Crew**에서 승무원을 배치하고 운전수·포수 자리를 정합니다.
6. 저장한 뒤 차량의 이동과 사격을 확인합니다.

직접 운전하려면 차량 AI를 끕니다. 어떤 무장을 쓸 수 있는지는 그 차량이 원래 가지고 있는 무장에 따라 달라집니다.

## 차량 개요에서 좌석 확인까지

0.3.5 차량 편집기에서 Overview로 현재 차량과 AI 상태를 확인하세요. Gimmicks의 이벤트 설정과 Crew의 좌석 배치는 따로 관리합니다. 서버와 클라이언트 모두 DWE 0.3.5를 사용하세요.

![같은 차량의 Overview → Gimmicks → Crew 순서로 탭을 비교합니다.](assets/media/guides/dec-20261213/crew.mp4 "화면 순서 · DWE 0.3.5 / Forge 1.20.1 · EN. 같은 차량의 Overview → Gimmicks → Crew 순서로 탭을 비교합니다.")

![Crew에서 좌석을 선택하면 오른쪽 Seat Details에 세부 정보가 표시됩니다. 목록이 오래됐다면 Refresh로 다시 읽으세요.](assets/media/guides/dec-20261213/crew-2.png "DWE 0.3.5 / Forge 1.20.1 · EN. Crew에서 좌석을 선택하면 오른쪽 Seat Details에 세부 정보가 표시됩니다. 목록이 오래됐다면 Refresh로 다시 읽으세요.")

## 다음에 만들 것

- 피격 시 후퇴·연막·승무원 하차: [차량 반응](#dochi-warfare-expanded/expanded-vehicle-gimmicks)
- 폭격·증원 요청: [지원 타임라인](#dochi-warfare-expanded/expanded-support-timeline)
- 이동·타겟·탄약 상세: [차량 AI](#dochi-warfare/warfare-vehicle-ai)
- 다른 차량 팩 사용: [호환 기종](#dochi-warfare-expanded/expanded-compatibility)

## 설정을 다시 쓰기

**Save As**는 차량의 설정을 보관합니다. 다른 차량에 **Load**해 적용합니다. **클론**은 차량 자체를 새로 소환할 때 사용합니다.

차량 설정은 `config/dochi_warfare/vehicle_ai/profiles/`, 지원 타임라인은 `config/dochi_warfare/vehicle_ai/gimmicks/`에 저장됩니다.

예전 `dochi_warfare_vehicle` JAR는 새 DWE와 함께 넣지 않습니다. 이전 프로필은 원본을 남기고 가져옵니다.

## 무전기·태블릿으로 지원 요청하기

관리자가 작성한 지원 타임라인을 일반 플레이어가 전술 명령 아이템으로 호출할 수 있습니다. [전술 명령 사용법](#dochi-warfare-expanded/expanded-tactical-orders)에서 작성·발급과 플레이어의 조준 사용을 구분해 설명합니다.

서버와 클라이언트에는 **같은 DWE 0.3.5 빌드**를 넣으세요. 버전 번호가 같아도 개발 시점에 따라 통신 내용이 다를 수 있습니다. Fabric에서는 Mod Menu로 DWE 차량 AI 설정에 들어갈 수 있습니다. 전술 정의는 **config/dochi_warfare/vehicle_ai/tactical_orders/**에 저장됩니다.

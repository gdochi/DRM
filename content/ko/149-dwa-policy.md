---
title: 개인 설정과 서버 강제 정책
slug: dwa-policy
order: 1445
description: 지도를 자유롭게 쓰게 하면서 적대 몹 레이더만 모두에게 끕니다.
product: dochi-world-atlas
category: 공유 장소와 서버 운영
section: server
status: 사용 안내
version: 0.1.4
audience: 제작자와 서버 운영자
---

## 개인 설정과 서버 설정 구분하기

**O** 또는 모드 목록의 Dochi's World Atlas로 엽니다. Fabric의 모드 목록은 Mod Menu가 제공합니다. 타이틀 화면과 편집 권한이 없는 플레이어는 **Personal settings**가 열립니다. 권한 레벨 2 이상은 월드에서 **General → Server settings**로 전환할 수 있습니다. DRM 사용 시 **Mods Config → Dochi's World Atlas**에서도 설정합니다.

전환 전 바꾼 값은 **Apply**로 먼저 저장합니다. 전용 서버와 LAN 공개 월드에서 운영자는 **Global features**, 플레이어는 **Server policy**를 봅니다. 비공개 싱글플레이는 개인 설정을 우선합니다.

| 정책 | 효과 |
| --- | --- |
| Player choice | 개인 설정 사용 시 내 선택, 꺼 두면 서버 기본값을 따릅니다. |
| Force on | 기능을 켠 상태로 고정합니다. 월드맵은 직접 M으로 엽니다. |
| Force off | 기능을 끄고 잠급니다. 월드맵을 보고 있으면 즉시 닫힙니다. |

## 생존 서버 설정 예시

1. **Global features → Minimap / World map → Player choice**.
2. **Hostile radar → Force off** · **Non-hostile radar → Player choice** · **Nearby players → Force off**.
3. **Apply**. 접속자에게 곧바로 반영됩니다. 개인 파일은 유지돼 잠금을 풀면 기존 선택을 다시 씁니다. 이 정책은 DWA 자체 기능에 적용됩니다. 외부 지도는 각각 따로 설정하세요.

## 나머지 정책과 이전 프로필

- **Terrain mapping** · **Personal pings** · **Quest markers**. 두 지도를 모두 끄면 지형 수집과 레이더가 멈춥니다. 퀘스트 자동 표식은 개인 핑과 독립적입니다.
- [DRM](#dochi-world-atlas/dwa-drm-quests) — `questOffers` / `questActive` / `questReports` / `questTrackedOnly` / `questWorld` / `questMini` / `questDetails`. 상세 정보를 강제로 끄면 진행도·보상·패널 동작을 숨깁니다.
- 새 프로필은 개인 선택으로 시작합니다. 이전 프로필에서 꺼 둔 기능은 강제 끄기로 읽습니다. 지도별 레이더나 퀘스트 제공자별 제한을 통일하려면 해당 정책을 다시 선택하고 적용하세요.

## 서버 프로필 참고

생존 서버 예시를 적용한 뒤 활성 프로필의 `globalFeatures`에서 다음 값들을 확인합니다. 아래는 일부 필드입니다. 다른 정책과 프로필 내용은 그대로 두세요.

```json
{
  "globalFeatures": {
    "minimap": "PLAYER_CHOICE",
    "worldMap": "PLAYER_CHOICE",
    "playerRadar": "FORCE_OFF",
    "monsterRadar": "FORCE_OFF",
    "animalRadar": "PLAYER_CHOICE"
  }
}
```

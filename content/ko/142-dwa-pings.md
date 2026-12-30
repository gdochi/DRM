---
title: 개인 핑 찍기와 목적지 안내
slug: dwa-pings
order: 1410
description: 다리에 이름을 붙이고 안내 대상을 바꾸거나 만료 시간을 지정합니다.
product: dochi-world-atlas
category: 지도와 탐험
section: explore
status: 사용 안내
version: 0.1.5
audience: 플레이어와 제작자
---

## 다리에 핑 찍기

- **G** — 192블록 안의 블록을 조준합니다. 닿는 블록이 없으면 발밑을 찍습니다. **Shift + G**는 안내 중인 개인 핑을 삭제합니다.
- **M** — 다리를 우클릭하고 **Add ping**을 선택합니다. 지울 때는 핑을 우클릭하고 **Delete ping**을 선택합니다. 편집 화면에서는 같은 조작으로 [공유 장소](#dochi-world-atlas/dwa-places)를 추가합니다.

![My pings에서 X 18, Z 0의 Ping 3을 선택하고 이름을 River Bridge로 바꿉니다.](assets/media/guides/dwa-013/personal-pings.mp4 "My pings에서 X 18, Z 0의 Ping 3을 선택하고 이름을 River Bridge로 바꿉니다.")

크리에이티브 모드에서는 현재 차원의 기록된 지형을 우클릭하고 **Teleport here**를 선택하면 이동합니다. 클라이언트와 서버 모두 0.1.5가 필요합니다.

## 목적지 바꾸기

**My pings**에서 항목을 골라 **Ping name**에 최대 40자로 이름을 적고 **Track ping**을 누릅니다. 장소나 퀘스트에서 이미 저장한 좌표를 다시 선택하면 기존 핑으로 안내합니다.

새 핑을 찍으면 그곳으로 안내합니다. 미니맵에서 따라가는 저장 핑은 하나입니다. 계정·월드 또는 서버·차원별로 **일반 핑 32개, DRM 퀘스트 핑 32개, FTB 퀘스트 핑 32개**를 따로 저장합니다. 한 종류가 가득 차면 그 종류에서 하나를 지우세요. **Clear all**은 현재 목록에 보이는 핑만 지웁니다. 정책으로 숨겨진 퀘스트 핑은 남습니다.

![거리는 높이를 뺀 수평 거리입니다. 미니맵 가장자리의 표식 쪽으로 걸은 뒤 월드맵에서 거리를 다시 확인하세요.](assets/media/guides/dwa-013/minimap-navigation.mp4 "거리는 높이를 뺀 수평 거리입니다. 가장자리 표식 쪽으로 돌아서 걸을 때 숫자가 줄어드는지 보세요.")

## 색상과 유지 시간

**O → Pings → Ping shape** — Pin / Diamond / Cross / Off. **Ping color** — Gold / Aqua / Red / Green / Violet. **Show distance to ping**을 켜면 월드맵에 거리가 표시됩니다.

![Pin을 Diamond로 바꾸고 Apply로 저장합니다.](assets/media/guides/dwa-013/ping-style.mp4 "Pin을 Diamond로 바꾸고 Apply로 저장합니다.")

**New ping duration**의 기본값 **Until deleted**는 재접속해도 남습니다. 10초·30초·120초 타이머에는 접속하지 않은 시간도 들어갑니다. 변경 후 새로 찍은 핑에만 적용됩니다. [퀘스트 자동 표식](#dochi-world-atlas/dwa-ftb)은 32칸을 쓰지 않습니다.

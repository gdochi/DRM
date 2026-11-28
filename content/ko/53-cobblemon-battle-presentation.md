---
title: 배틀 연출
slug: cobblemon-battle-presentation
order: 530
description: Battle Presentation Maker의 화면과 제작 방법입니다.
product: drm-cobblemon-editor
category: Battle Presentation Maker
section: presentation
status: Draft
version: Fabric / NeoForge 0.3.2
audience: 전투 연출 제작자
tags:
  - presentation
  - editor
  - workflow
---

Fabric 1.21.1의 Battle Presentation은 호환 BBS 모델을 미리보기와 재생에 사용할 수 있습니다. GeckoLib와 BBS는 모델 파일의 애니메이션을 사용합니다. 인간형 부위 포즈는 Steve/Alex 모델에서 설정합니다.

## 재생 시각을 보며 연출 편집하기

**Battle Presentation Maker**는 가운데 미리보기와 아래 타임라인을 함께 사용합니다. 다음 화면은 기본 Trainer 연출의 **0틱**입니다. **Play**로 재생하거나 눈금자를 드래그해, 글자·모델·효과가 나오는 시각으로 이동합니다.

![기본 연출 0/144틱의 캔버스와 레이어 타임라인.](assets/media/guides/cobble-029-neo1211/cobble-presentation.png "0.2.9 / NeoForge 1.21.1. 왼쪽은 레이어와 큰 분류, 오른쪽은 선택한 레이어의 설정입니다. 이 편집 화면은 실제 배틀에서 재생을 완료한 결과 화면과 구분합니다.")

## 첫 등장 연출 만들기

1. DRM 에디터 목록에서 **Battle Presentation Maker**를 열고 기본 예제를 불러옵니다.
2. **Add Label**로 VS 문구를 넣고 **Add Texture**로 그림을 넣습니다.
3. 캔버스에서 글자·그림·모델의 위치와 크기를 정합니다.
4. 아래 타임라인에서 각 요소가 나올 시작·종료 시각을 정하고 재생합니다.
5. **Save As**로 저장합니다.
6. 트레이너 편집기의 **General → Battle Presentation**에서 이 파일을 고릅니다.

이 장면은 배틀 시작 전에 보여 줍니다. **Duration**은 장면 길이이며, 라운드의 **Battle start delay**는 그 뒤의 추가 대기 시간입니다. **Skippable**을 켜면 플레이어가 건너뛸 수 있습니다.

## 영상으로 첫 연출 따라 만들기

배틀 프레젠테이션은 **배틀에 진입할 때 보여 줄 화면**을 만드는 도구입니다. 월드 안에서 카메라를 이동시키는 [씬 메이커](#core-fabric/scene-maker)와 작업 대상이 다릅니다. 처음에는 기본 Trainer 예제에 글자 하나만 추가하고, 아래 순서로 움직임과 모델 설정을 확장하세요.

영상은 실제 **Cobblemon Editor 0.2.9 / DRM 0.3.1 / NeoForge 1.21.1** 편집 화면을 촬영했습니다. 영문 UI에 영문 설명 자막과 클릭 표시를 덧붙인 무음 영상입니다. 본문의 순서와 함께 보고, 작은 입력값은 전체 화면으로 확대하거나 일시정지해 확인하세요.

### 1. 글자 추가와 화면 배치

![Label을 추가하고 내용·글자 크기·최종 위치·앞뒤 순서를 정한 뒤 타임라인으로 확인합니다.](assets/media/guides/tutorial-videos-20261107/battle-label-layout.mp4 "Add Label → Content → Layout → 타임라인 확인. 촬영 도구가 실제 편집기의 입력 경로를 조작한 예제입니다.")

1. **Add Label → Content**에서 문구를 **RIVAL CHALLENGE**, **Font Size**를 **30**으로 정합니다. Width와 Height는 글자가 들어가는 상자이고, 글자 크기는 Font Size로 따로 바꿉니다.
2. **Layout**에서 Final X **320**, Final Y **70**, Width **360**, Height **70**, Layer **60**을 입력합니다. 위치는 Stage 안의 좌표이며 Layer는 모델·장식과 겹칠 때 앞뒤 순서를 정합니다.
3. 영상처럼 **Content → Layout**으로 탭을 한 번 전환해 입력을 반영한 뒤 아래 눈금자의 **60틱** 부근을 눌러 글자를 확인합니다. 0틱에서 보이지 않더라도 삭제하기 전에 활성 구간과 Fade In을 확인하세요.
4. 다음 [움직임 영상](#drm-cobblemon-editor/battle-presentation-layers-runtime)에서 같은 글자의 등장·이동·퇴장을 설정합니다.

### 2. 모델·오디오와 사용자 파일 저장

![Actors에서 모델 크기와 회전을 바꾸고 Intro 사운드 시작점을 설정한 뒤 사용자 연출 파일로 저장합니다.](assets/media/guides/tutorial-videos-20261107/battle-actors-audio.mp4 "Actors → Audio → Save As. 편집·파일 저장 과정이며 실제 전투의 음향 재생을 녹음한 영상은 아닙니다.")

1. **Actors**에서 Player/Opponent와 Trainer/파티 슬롯 중 편집할 대상을 먼저 확인합니다. 영상은 기본으로 선택된 Opponent의 Scale을 **60**, Yaw를 **−25**로 바꿉니다. Pokemon 타입에는 사람형 관절 Pose를 적용하지 않습니다.
2. **Audio**에서 Intro Sound를 **minecraft:ui.toast.challenge_complete**, Start Tick을 **20**으로 입력합니다. Intro는 등장 연출의 소리이고, Battle은 실제 배틀 시작 뒤의 소리입니다. 이 영상은 무음이므로 직접 **Play/Stop**으로 미리 들으세요. 사용 여부도 확인합니다.
3. **Save As**에 **custom/tutorial_rival.json**을 입력하고 **Save**합니다. Name은 표시 이름이며, 다음 단계에서 연결할 값은 저장 경로입니다.
4. 트레이너 편집기의 **General → Battle Presentation**에서 저장한 파일을 선택하고 **트레이너 파일도 저장**합니다. 이미 같은 원본 파일을 추적하는 NPC라면 다음 전투에서 확인합니다. 새 NPC에는 해당 트레이너 파일을 적용하세요.
5. 실제 전투에서 이름·상대 모델·소리·종료 후 배틀 전환을 확인합니다. 편집기 미리보기와 파일 저장만으로 NPC 연결까지 완료되는 것은 아닙니다. [트레이너의 실제 배틀 시작 영상](#drm-cobblemon-editor/cobblemon-trainer-editor)도 함께 보세요.

## 네 개의 작업 영역

| 영역 | 조작 | 저장 결과 |
| --- | --- | --- |
| 왼쪽 Layers | Label, Texture, Color 추가·선택·삭제, 행 드래그 | 요소 목록과 Z 순서 |
| 중앙 Canvas | 현재 재생 틱 미리보기, 요소와 액터 직접 선택·이동 | 선택 요소의 시작/최종 위치 또는 액터 X/Y |
| 오른쪽 Inspector | `요소`, `모델`, `배경`, `오디오` 모드와 세부 탭 | 콘텐츠, 변환, 애니메이션, 액터, 사운드 설정 |
| 아래 Timeline | 재생, 일시정지, 다시 시작, 스크럽, 시작·종료 핸들 | 각 요소의 활성 구간 |

Player Model과 Opponent Model은 삭제할 수 없는 특수 액터 행입니다. 숨기려면 `선택 모델 렌더`를 끕니다. 사용자 요소는 행을 위아래로 드래그하면 Z값이 다시 계산되어 저장 순서와 미리보기 순서가 함께 바뀝니다.

## Inspector 모드

| 모드 | 하위 탭·대상 | 편집 기능 |
| --- | --- | --- |
| `Element` | `Layout`, `Content`, `Animation` | 선택 레이어의 위치·크기·Z, 글자·이미지·색, 활성 구간·Fade·From/To·Easing |
| `Actors` | Player/Opponent, `Transform`/`Pose` | 모델 표시, 타입, 위치, 크기, 회전, Z, 사람형 관절 자세 |
| `Background` | World Background, Stage Image | 화면 어둡힘, Fade, 배경 이미지, Opacity, Fit, Crop |
| `Audio` | Intro/Battle | 사운드 ID, 사용 여부, Volume, Pitch, Intro Start Tick, 미리 듣기 |

Element를 선택하지 않으면 Element Inspector의 상세 필드는 나타나지 않습니다. Canvas에서 요소 또는 액터를 직접 클릭하면 Inspector 모드와 선택 대상도 같이 바뀝니다.

## 레이어 추가

| 버튼 | 생성되는 요소 | 기본 용도 |
| --- | --- | --- |
| `Add Label` | 글자 레이어 | VS 문구, 참가자 이름, 안내 문구 |
| `Add Texture` | 이미지 레이어 | 로고, 프레임, 속도선, 장식 |
| `Add Color` | 단색 사각형 | 패널, 플래시, 화면 분할 |
| `Remove` | 선택 요소 삭제 | Player/Opponent 액터는 삭제 대상이 아님 |

새 요소는 고유한 순번을 붙인 ID와 기본 위치·크기·애니메이션을 갖습니다. ID는 타임라인과 레이어 목록에서 요소를 구분하므로 복제나 직접 JSON 편집 후 중복되지 않게 유지하세요.

## 문서 제한과 기본 좌표

| 항목 | 범위 |
| --- | ---: |
| Duration | 1–600틱, 최대 30초 |
| 요소 수 | 최대 64개 |
| Stage Width | 320–3840, 기본 960 |
| Stage Height | 180–2160, 기본 540 |
| 요소 Width / Height | 1–3840 / 1–2160 |
| Z | -1000–1000 |
| Label Text | 최대 512자 |
| Font Size | 4–128 |
| Motion Scale | 0.01–20 |
| Motion Rotation | -3600–3600도 |
| Alpha / Image Opacity | 0–1 |

Stage 원점은 왼쪽 위이며 X는 오른쪽, Y는 아래로 증가합니다. 기본 중앙은 X 480, Y 270입니다. 화면 밖으로 나간 요소는 보이지 않습니다.

## Create New, Reset, Load, Save

| 작업 | 기능 |
| --- | --- |
| `Create New` | 안전한 새 연출 템플릿과 단계별 튜토리얼을 엽니다. |
| `Reset` | 현재 편집값을 기본 트레이너 연출로 되돌립니다. 저장되지 않은 변경은 사라집니다. |
| `Load` | `cobblemon/battle_presentations/` 아래의 다른 연출 파일로 편집 대상을 바꿉니다. |
| `Save` | 현재 파일 경로에 덮어씁니다. 아직 경로가 없으면 `Save As` 흐름을 사용합니다. |
| `Save As` | `custom/gym_intro.json` 같은 새 상대 경로에 저장합니다. `.json`을 생략하면 자동으로 붙습니다. |

Name은 JSON 내부 표시 이름이고 트레이너가 참조하는 값은 `Save As` 파일 경로입니다. 이름만 같게 만든 파일은 자동 연결되지 않습니다.

Battle Presentation 문서는 현재 스키마 5로 저장됩니다. 구형 스키마 1–4 파일은 호환 필드를 사용해 읽지만, 저장하면 현재 구조로 정규화됩니다. `schemaVersion`을 지원 범위 밖의 값으로 직접 바꾸면 로드되지 않습니다.

## Pose Workbench

Player 또는 Opponent 액터가 Steve/Alex 사람형 모델일 때 `Pose` 탭에서 `Pose Workbench`를 열 수 있습니다. 에디터 안의 큰 3D 미리보기로 관절을 확인하면서 다음 부위를 조정합니다.

- Head, Body
- Left/Right Arm
- Left/Right Leg
- 각 부위의 Pitch, Yaw, Roll

`Neutral`, `Ready`, `Victory` 프리셋과 축별 Reset, 반대편 복사·미러, 전체 보기 Reset을 제공합니다. 미리보기는 드래그로 회전하고 마우스 휠로 확대·축소합니다. `Save Pose`를 눌러야 Actor Inspector로 돌아가며 현재 문서에 변경을 유지합니다.

Pokemon 액터는 사람형 관절 포즈를 사용하지 않고 전체 모델 회전만 지원합니다.

## 이미지와 사운드 선택

이미지 브라우저는 현재 클라이언트가 찾을 수 있는 연출 이미지 리소스를 검색합니다. 0.1.6에서는 검색 결과를 페이지로 나누고 필요한 썸네일만 불러오므로 리소스가 많은 팩에서도 처음 여는 부담이 줄었습니다. 선택한 이미지의 원본 크기를 읽을 수 있으면 새 Texture의 크기와 Crop 초기값을 구성하는 데 사용합니다.

Texture와 Stage Image는 Minecraft 리소스 ID를 사용합니다. Windows 절대 경로나 서버의 임의 PNG 경로는 플레이 클라이언트에서 읽을 수 없습니다. 사용자 이미지는 모든 접속 클라이언트가 가진 리소스팩 또는 모드 리소스로 배포해야 합니다.

사운드 선택기는 등록된 Sound ID를 검색합니다. Inspector의 `Play`와 `Stop`은 편집 미리 듣기이며, 저장된 타임라인 재생 위치나 실제 전투 상태를 바꾸지 않습니다.

## Canvas 직접 조작

- 요소 드래그: 최종 위치와 시작 위치를 같은 거리만큼 이동해 기존 이동 방향을 유지합니다.
- 요소 모서리 드래그: Width와 Height를 조정합니다.
- 회전 핸들 드래그: 최종 Rotation을 조정합니다.
- 액터 드래그: 선택 액터의 X/Y를 조정합니다.
- 레이어 행 드래그: 목록 순서와 Z 순서를 재배치합니다.
- 타임라인 구간 몸통 드래그: 활성 구간을 이동합니다.
- 시작·종료 핸들 드래그: Start Tick과 End Tick을 조정합니다.

수치 입력과 직접 조작은 같은 데이터에 연결됩니다. 필드에 값을 입력한 뒤 다른 선택으로 이동하면 현재 값이 먼저 동기화됩니다.

## 제작 순서

1. Duration과 `Skippable`을 먼저 정합니다.
2. World Background와 Stage Image를 정합니다.
3. 큰 Color Layer로 화면 구도를 만듭니다.
4. Player/Opponent 액터 위치와 Z를 정합니다.
5. Label과 Texture 내용을 채웁니다.
6. Start/End Tick과 Fade를 맞춥니다.
7. 시작 위치·크기·회전과 Easing으로 움직임을 만듭니다.
8. Intro/Battle Audio를 설정하고 전체 재생합니다.
9. `Save As`로 저장한 뒤 Cobblemon Editor의 Battle Presentation 경로에 선택합니다.
10. 트레이너 파일을 저장하고 다음 전투에서 연출을 확인합니다. 같은 원본 경로를 추적하는 NPC는 보통 다시 Apply할 필요가 없습니다.

미리보기에서 배치를 잡은 뒤 NPC에게 적용해 스킨·모델·화면 비율·소리를 확인합니다.

## 파티 모델과 Motion

`Actors` → `Player` 또는 `Opponent` → `Trainer / 1–6`에서 양쪽 여섯 슬롯을 편집합니다. 각 슬롯의 `Render selected model`, `Transform`, `Pose`, `Motion`을 따로 설정합니다. 기본 연출은 파티 슬롯을 숨기며 `presets/vs_party_showcase.json`은 6+6 슬롯을 켠 선택용 예시입니다.

에디터는 샘플 포켓몬을 표시하고 실전에는 서버가 해당 배틀 파티의 외형을 넣습니다. 없는 슬롯은 비어 있으며 숨긴 슬롯의 종족·기술·능력치·도구를 보내지 않습니다. 모델은 월드에 소환되지 않습니다.

Motion에서 시작·끝, 진입·퇴장 시간, 오프셋·배율·유지 이동을 편집합니다. 참고용 JSON 옵션 `actors.*.animation.fitToModel`은 전신 크기 보정, `camera`는 최대 64개의 틱별 위치·확대·회전 키프레임입니다. 키프레임 목록 자체는 JSON에서 편집하고 에디터 미리보기로 확인합니다. `step`, `linear`, `ease_in`, `ease_out`, `ease_in_out`을 사용할 수 있습니다.

## 새 기본 연출

| 파일 | 기본 길이 | 용도 |
| --- | --- | --- |
| `presets/vs_trainer.json` | 144틱 / 7.2초 | 트레이너 등장과 이름 |
| `presets/vs_pokemon.json` | 132틱 / 6.6초 | 야생 등장 |
| `presets/vs_boss_trainer.json` | 168틱 / 8.4초 | 보스 트레이너 |
| `presets/vs_legendary_pokemon.json` | 184틱 / 9.2초 | 전설 포켓몬 |
| `presets/vs_party_showcase.json` | 168틱 / 8.4초 | 선택적 6+6 파티 표시 |

길이는 정상 20 TPS 기준입니다. 새 일반 프리셋은 화면 전체 배경과 모델 전신 보정을 사용합니다. 기본 파일은 템플릿으로 두고 `Save As`로 사용자 파일을 만드세요. 사용자 JSON을 새 프리셋으로 일괄 덮어쓰지 마세요.

`raster_warp`, `vs_ribbon`, `versus_mark`, `iris_shutter`, `arena_depth`, `wild_meadow`, `wild_grass`, `rift_sky`, `ground_shadow`, `light_sweep`, `dust_motes` 효과도 사용할 수 있습니다. 일반 야생·RCT·PvP에 연결하려면 [배틀 연출 적용](#drm-cobblemon-editor/cobblemon-encounter-presentations)을 사용합니다.

## 블록 무대·FX와 스케줄러

0.2.4의 Region·FX 제작은 [블록 무대와 FX](#drm-cobblemon-editor/cobblemon-presentation-region-fx), 클론·장면·배틀 실행 연결은 [배틀 스케줄러](#drm-cobblemon-editor/cobblemon-battle-scheduler)를 확인하세요.

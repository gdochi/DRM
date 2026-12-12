# 체인지로그 번역 검토 기록

2026년 12월 12일에 영어 원문과 7개 언어의 번역을 대조했다. 모드별 144개 버전의 기록이 로더와 마인크래프트 버전별로 325개 본문에 나뉜다. 같은 문장이 다시 나올 때는 하나의 번역을 공유한다. 아래 숫자는 중복을 제외한 번역 키를 기준으로 세었다.

| 언어 | 대조한 항목 | 이번 검토에서 변경한 항목 | 확인한 용례 |
| --- | ---: | ---: | --- |
| 한국어 | 2,037 | 1,434 | [오버워치 패치 노트](https://overwatch.blizzard.com/ko-kr/news/patch-notes/live/2026/8/), [Unity 편집 화면](https://docs.unity3d.com/kr/current/Manual/EditingInPrefabMode.html) |
| 일본어 | 2,037 | 1,848 | [파이널 판타지 XIV 오류 안내](https://jp.finalfantasyxiv.com/lodestone/news/detail/e195d2b0457c600ee496001916d342e068abf23a), [포켓몬 배틀](https://www.pokemon.co.jp/ex/sword_shield/howtoplay/190605_02.html), [Unity 프리팹](https://docs.unity3d.com/ja/560/Manual/InstantiatingPrefabs.html) |
| 중국어 간체 | 2,037 | 1,844 | [원신 업데이트](https://ys.mihoyo.com/main/news/detail/163470), [Unity 속성 창](https://docs.unity3d.com/cn/current/Manual/UsingTheInspector.html) |
| 스페인어 | 2,037 | 1,835 | [히어로즈 오브 더 스톰 패치 노트](https://news.blizzard.com/es-es/article/24244471/notas-del-parche-de-equilibrio-de-heroes-of-the-storm-19-de-febrero-de-2026), [Godot 속성 패널](https://docs.godotengine.org/es/4.x/tutorials/editor/inspector_dock.html) |
| 포르투갈어(브라질) | 2,037 | 1,848 | [월드 오브 워크래프트 업데이트](https://news.blizzard.com/pt-br/article/24246298/notas-da-segunda-atualizacao-de-pre-expansao-de-midnight), [Godot 에디터](https://docs.godotengine.org/pt-br/4.x/getting_started/introduction/first_look_at_the_editor.html), [포켓몬 챔피언스](https://www.pokemon.com/br/noticias/atualizacao-de-balanceamento-do-pokemon-champions-dezembro-de-2026) |
| 프랑스어 | 2,037 | 1,838 | [월드 오브 워크래프트 재사용 대기시간 안내](https://news.blizzard.com/fr-fr/article/24226697/le-gestionnaire-de-temps-de-recharge-et-les-mises-a-jour-a-venir), [Godot 속성 패널](https://docs.godotengine.org/fr/4.x/tutorials/editor/inspector_dock.html) |
| 러시아어 | 2,037 | 1,820 | [히어로즈 오브 더 스톰 업데이트](https://news.blizzard.com/ru-ru/article/24303007/opisanie-obnovleniya-heroes-of-the-storm-28-sentyabrya-2026-g), [마인크래프트 몹 안내](https://www.minecraft.net/ru-ru/article/minecraft-mobs), [Godot 속성 패널](https://docs.godotengine.org/ru/4.x/tutorials/editor/inspector_dock.html) |
| 합계 | 14,259 | 12,467 | |

## 검토 방법과 한계

- 작업 시작 직전의 번역 파일을 기준으로 값이 달라진 항목을 집계했다. 이 숫자에는 용어 통일과 문체 수정도 포함된다. 영어 원문과 공개 파일 정보는 유지했다.
- 로컬 언어 모델로 번역 후보를 만들고, 다국어 문장 유사도 모델로 기존 번역과 최종 번역을 각각 영어 원문에 대조했다. 유사도가 낮거나 다른 문장에 더 가까운 항목, 번호가 밀린 묶음, 길이나 숫자가 달라진 항목을 재검토했다. 예전 교정본을 보존하고 문맥에 맞춰 개별 교정했다. 언어별 원어민이 모든 문장을 직접 감수한 단계는 거치지 않았다.
- 화면의 짧은 제목과 본문을 구분했다. 예를 들어 ‘대화 개선’이라는 제목에 원문에 없는 오류 수정 설명을 붙이지 않는다. 설치 안내에서 같은 빌드를 쓰라는 지시도 이미 호환된다는 설명으로 바꾸지 않는다.
- `Spawner`는 생성 기능을 가리키므로 ‘스포너’로 쓴다. `presentation`은 배지 획득이나 배틀 시작 장면을 가리킬 때 ‘연출’로 쓴다. `Better Combat`과 `Remnant Msg` 등 실제 이름은 검색할 수 있게 남긴다.
- 포켓몬 기술 이름은 [PokeAPI의 다국어 데이터](https://github.com/PokeAPI/pokeapi/tree/master/data/v2/csv)와 [스킬스왑의 언어별 이름](https://pokemondb.net/move/skill-swap/) 등을 대조했다. 예를 들어 한국어로는 ‘스킬스왑’, ‘심플빔’, ‘자기암시’로 쓴다.
- 같은 문자 체계 안에서 일어나는 오역은 문자 검사로 모두 걸러지지 않는다. 예를 들어 일본어에서도 한자를 쓰므로 중국어 간체 표현이 섞이면 실제 문장을 다시 읽어야 한다. 자동 검사는 이때 발견한 일부 혼입 사례를 추가로 점검한다.

## 다시 검사하기

아래 명령은 저장소 루트에서 순서대로 실행한다. 로컬 언어 모델 없이도 번역 누락, 일부 잘못된 문자와 고유명사, 링크, 자리표시자, 빌드 결과, 버전별 화면과 원문 전환을 다시 점검할 수 있다. 문장의 뜻과 문체를 검토하는 방법은 [체인지로그 작업 절차](changelog-workflow.md)에 정리했다.

```powershell
node --test scripts/changelog-i18n.test.mjs
npm.cmd run build -- --strict-changelogs
node scripts/verify-changelog-localization.mjs
npm.cmd run verify
npm.cmd run verify:translations
$env:DOCHI_CHANGELOG_EVIDENCE = 'build/changelog-check'
npm.cmd run verify:changelogs
node scripts/verify-warfare-changelogs.mjs
```

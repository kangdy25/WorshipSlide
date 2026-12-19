# 프로젝트 구조

제품 범위와 창·내비게이션은 [기능 명세](specifications.md#제품-범위와-화면)를 참고합니다. [앱 진입점](../../src/main/index.ts) · [화면 진입점](../../src/renderer/App.tsx)

## 화면과 저장 경로

| 기능 | 렌더러 | 메인 프로세스 |
| --- | --- | --- |
| 성경 | [BiblePage](../../src/renderer/pages/BiblePage.tsx), [성경 설정](../../src/renderer/contexts/UserSettingsContext.tsx), [저장 훅](../../src/renderer/hooks/usePPTGenerator.ts) | [구절 조회](../../src/main/ipc/verseHandler.ts) → [입력 파싱과 성경 조회](../../src/main/utils/parseVerse.ts). [PPT 저장](../../src/main/ipc/pptHandler.ts) → [현재 출력](../../src/main/utils/addBibleSlide.ts) 또는 [레거시 출력](../../src/main/utils/generatePPT.ts) |
| 찬양 | [LyricsPage](../../src/renderer/pages/LyricsPage.tsx), [가사 분리와 데이터 계약](../../src/shared/lyrics.ts) | [찬양 IPC](../../src/main/ipc/lyricsHandler.ts) → [찬양 PPT 생성](../../src/main/utils/generateLyricsPPT.ts) |
| 배경 | 작업별 [배경 훅](../../src/renderer/hooks/useSlideBackground.ts) | [배경 선택·검증](../../src/main/ipc/slideBackgroundHandler.ts) → [PPT 배경 및 OOXML 처리](../../src/main/utils/slideBackground.ts) |

## IPC 계약

[Preload](../../src/preload/index.ts)는 `window.electronAPI`에 아래 작업을 노출합니다. IPC 데이터 구조와 타입은 [렌더러 타입 선언](../../types/electron.d.ts), [공유 계약](../../src/shared/lyrics.ts), [비율·좌표 타입](../../src/shared/slideLayouts.ts)이 정의합니다. [Electron 보안 규칙](../../AGENTS.md#electron-보안)

| 작업 | 입력과 결과 |
| --- | --- |
| `fetchVerse` → `fetch-verse` | 성경 검색어와 역본 표시 이름을 받아 구절 문자열 배열을 반환합니다. 오류는 `Error:`로 시작하는 문자열을 담은 배열입니다. [역본 생략 시 동작](pitfalls.md#성경-역본-생략-경로와-파서의-기대값) |
| `generateSlide` → `generate-slide` | `SlideDataType`에 입력, 역본, 글자 속성, 선택 형식·배경을 담습니다. [성경 핸들러](../../src/main/ipc/pptHandler.ts)가 유효성을 검사하고 파일 대화상자와 출력을 처리합니다. |
| `generateLyrics` → `generate-lyrics-slide` | `LyricsExport`에 제목, 순서가 있는 가사 배열, 비율, 글자 속성, 선택 좌표·배경을 담습니다. [찬양 핸들러](../../src/main/ipc/lyricsHandler.ts)가 허용 값과 길이를 확인합니다. UI의 색상·정렬은 [기능 명세](specifications.md#찬양-워크플로)를 따릅니다. |
| 배경 선택·읽기·해제 | `chooseSlideBackground`는 이미지 미리보기 또는 비디오 크기를 포함한 선택 결과, 취소, 오류를 구분합니다. `readSlideVideoChunk`는 비디오 구간을 `ArrayBuffer`로 반환하고 `releaseSlideBackground`는 선택을 해제합니다. [미디어 핸들러](../../src/main/ipc/slideBackgroundHandler.ts) |
| `showAlert` → `show-alert` | 메시지와 선택적 알림 유형으로 네이티브 메시지 상자를 띄우고 성공 여부를 반환합니다. [알림 핸들러](../../src/main/ipc/pptHandler.ts) |

두 저장 작업은 `SaveResult`의 `success`와 `message`를 반환하고, 취소는 `canceled`로 구분합니다. 배경 ID는 선택한 `WebContents`와 성경·찬양 워크플로에 연결됩니다. 렌더러는 파일 경로 대신 해당 ID를 내보내기에 전달합니다. 이미지·MP4 허용 형식과 크기, 청크 크기, 가사 길이의 정확한 기준은 공유 상수와 각 핸들러의 검증 로직을 확인합니다.

## 입력과 레이아웃

- 성경은 개역개정, 개역한글, 새번역, KJV, NIV를 지원합니다. 입력은 장 전체, 한 절 또는 절 범위를 받아 절당 한 장으로 저장합니다. 역본·검색어·타이포그래피는 성경 컨텍스트에, 성경 배경은 `App`에 둡니다. [성경 상수](../../src/main/constant/bible.ts) · [구절 파서 테스트](../../src/main/utils/parseVerse.test.ts)
- 찬양 화면은 최초 진입 이후 숨긴 상태로 유지되어 홈에 다녀와도 입력이 남습니다. 편집 상태와 PPT 저장 결과는 찬양 화면 안에 남습니다. [가사 분리·저장 규칙](specifications.md#찬양-워크플로) · [화면 회귀 테스트](../../src/renderer/App.test.tsx)
- [공유 좌표](../../src/shared/slideLayouts.ts)는 미리보기와 PPT 생성에 사용합니다. 성경 24:9의 좌우 본문과 찬양의 단일 가사 상자에는 서로 다른 좌표 계산이 적용됩니다. [넘침 검사](../../src/shared/textOverflow.ts)는 글자 폭을 추정하므로 실제 PowerPoint 줄바꿈은 [수동 검증](tasks.md)에서 확인합니다.

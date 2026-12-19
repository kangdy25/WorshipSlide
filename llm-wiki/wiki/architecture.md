# 프로젝트 구조

제품 범위와 창·내비게이션 요구사항은 [제품 범위](../../AGENTS.md#mission)와 [UI 구조 규칙](../../AGENTS.md#required-ui-architecture)에 있습니다. [앱 진입점](../../src/main/index.ts) · [화면 진입점](../../src/renderer/App.tsx)

## 화면과 저장 경로

| 기능 | 렌더러 | 메인 프로세스 |
| --- | --- | --- |
| 성경 | [BiblePage](../../src/renderer/pages/BiblePage.tsx), [성경 설정](../../src/renderer/contexts/UserSettingsContext.tsx), [저장 훅](../../src/renderer/hooks/usePPTGenerator.ts) | [구절 조회](../../src/main/ipc/verseHandler.ts) → [입력 파싱과 성경 조회](../../src/main/utils/parseVerse.ts). [PPT 저장](../../src/main/ipc/pptHandler.ts) → [현재 출력](../../src/main/utils/addBibleSlide.ts) 또는 [레거시 출력](../../src/main/utils/generatePPT.ts) |
| 찬양 | [LyricsPage](../../src/renderer/pages/LyricsPage.tsx), [가사 분리와 데이터 계약](../../src/shared/lyrics.ts) | [찬양 IPC](../../src/main/ipc/lyricsHandler.ts) → [찬양 PPT 생성](../../src/main/utils/generateLyricsPPT.ts) |
| 배경 | 작업별 [배경 훅](../../src/renderer/hooks/useSlideBackground.ts) | [배경 선택·검증](../../src/main/ipc/slideBackgroundHandler.ts) → [PPT 배경 및 OOXML 처리](../../src/main/utils/slideBackground.ts) |

[Preload](../../src/preload/index.ts)가 `window.electronAPI`에 정해진 작업을 노출하고 [타입 선언](../../types/electron.d.ts)이 호출 계약을 정의합니다. 배경 파일은 선택한 `WebContents`와 성경·찬양 구분에 연결되며, 렌더러는 파일 ID를 내보내기에 전달합니다. [Electron과 IPC 규칙](../../AGENTS.md#electron-and-security-rules)

## 입력과 레이아웃

- 성경은 개역개정, 개역한글, 새번역, KJV, NIV를 지원합니다. 입력은 장 전체, 한 절 또는 절 범위를 받아 절당 한 장으로 저장합니다. 역본·검색어·타이포그래피는 성경 컨텍스트에, 성경 배경은 `App`에 둡니다. [성경 상수](../../src/main/constant/bible.ts) · [구절 파서 테스트](../../src/main/utils/parseVerse.test.ts)
- 찬양 화면은 최초 진입 이후 숨긴 상태로 유지되어 홈에 다녀와도 입력이 남습니다. 전체 가사가 원본이며 반복 후렴을 유지합니다. 편집 상태와 PPT 저장 결과는 찬양 화면 안에 남습니다. [가사 분리·저장 규칙](../../AGENTS.md#lyrics-workflow-rules) · [화면 회귀 테스트](../../src/renderer/App.test.tsx)
- [공유 좌표](../../src/shared/slideLayouts.ts)는 미리보기와 PPT 생성에 사용합니다. 성경 24:9의 좌우 본문과 찬양의 단일 가사 상자에는 서로 다른 좌표 계산이 적용됩니다. [넘침 검사](../../src/shared/textOverflow.ts)는 글자 폭을 추정하므로 실제 PowerPoint 줄바꿈은 [수동 검증](tasks.md)에서 확인합니다.

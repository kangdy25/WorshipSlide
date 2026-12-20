# 검증 기준

[기능·출력 명세](specifications.md) · [검증 상태](tasks.md) · [에이전트 검증 원칙](../../AGENTS.md#테스트와-검증)

실행 명령의 원본은 [package.json](../../package.json), CI 작업·샘플 데이터·패키징 옵션의 원본은 [GitHub Actions](../../.github/workflows/main.yml)다. 저장소를 새로 받았을 때의 샘플 데이터 준비는 [개발 안내](../../README.md#development)를 참고한다.

## Codex 작업 종료 시 Wiki 점검

[프로젝트의 Stop 훅](../../.codex/hooks.json)은 Git 작업 트리와 로컬 미푸시 변경에서 코드와 관련 Wiki 문서가 함께 바뀌었는지 확인한다. 작업 트리가 깨끗하고 최종 보고에 현재 커밋 해시가 있으면 그 커밋도 확인한다. [점검 스크립트](../../.codex/hooks/check-wiki.mjs)

관련 문서 변경이 보이지 않으면 확인할 페이지를 경고로 안내한다. 파일 경로를 기준으로 판단하므로 실제 동작과 문서의 일치 여부는 [Wiki 운영 규칙](../../AGENTS.md#llm-wiki-운영-규칙)에 따라 검토한다. Codex에서 [프로젝트 훅을 검토하고 신뢰](https://learn.chatgpt.com/docs/hooks#review-and-trust-hooks)하면 실행된다.

## 자동 회귀 검증

| 변경 영역 | 확인할 동작 | 기존 근거 |
| --- | --- | --- |
| 홈과 상태 | 홈↔성경, 홈↔찬양 전환. 각 기능의 입력·설정 분리와 기존 UI 동작 | [화면 테스트](../../src/renderer/App.test.tsx) |
| 성경 입력과 저장 | 역본·장·단일 절·범위, 글자 설정, 슬라이드 수, 저장·취소·오류, 레거시 결과 보존 | [파서 테스트](../../src/main/utils/parseVerse.test.ts) · [저장 IPC 테스트](../../src/main/ipc/pptHandler.test.ts) · [레거시 출력 테스트](../../src/main/utils/generatePPT.output.test.ts) |
| 찬양 입력과 저장 | LF·CRLF, 연속·선두·후미 빈 줄, 공백만 있는 줄, 빈 입력, Unicode, 반복 후렴, 장 내부 줄바꿈. 전체 가사 수정 후 미리보기와 출력 순서 일치. 취소·오류 후 입력 보존과 긴 줄 넘침 경고 | [화면 테스트](../../src/renderer/App.test.tsx) · [가사 분리·출력 테스트](../../src/main/utils/newSlideFormats.test.ts) |
| PPTX 구조 | `ppt/presentation.xml`의 `p:sldSz`, 슬라이드 수, 텍스트 노드와 편집 가능 텍스트 상자, 이미지·미디어 관계. 성경 좌우 패널과 배경, 찬양 양쪽 비율의 단일 가사 상자와 좌표·전체 배경, 이미지 cover/crop과 비디오 설정 | [신규 비율 출력 테스트](../../src/main/utils/newSlideFormats.test.ts) |
| 배경과 IPC | 형식·크기·잘못된 이미지·잘못된 선택 ID 등 경계 검증, 선택·저장 취소. 출력 XML이 통과해도 실제 파일 대화상자와 이미지 디코딩은 필요에 따라 별도로 확인 | [배경 IPC](../../src/main/ipc/slideBackgroundHandler.ts) · [기능 테스트](../../src/renderer/App.test.tsx) |
| 설치·업데이트 | 기존 `userData` 경로 선택, 패키지 여부에 따른 업데이트, 실패 처리 | [앱 초기화 테스트](../../src/main/index.test.ts) · [업데이트 테스트](../../src/main/services/updater.test.ts) |

## 수동 검증

| 항목 | 실환경 확인 내용 |
| --- | --- |
| Windows PowerPoint | 성경·찬양 두 비율에서 실제 글꼴, 줄바꿈, 가사 위치, 배경 크롭, 텍스트 편집, MP4 자동 반복·무음, 복구 메시지 확인 |
| 기존 설치 업데이트 | 기존 1.3.1 → 2.0.0 설치 전환과 현재 지원 배포판까지의 이동 경로를 릴리스 전 조사한다. 동일 설치 인식, 데이터 경로, 다운로드 오류와 설치 적용 결과를 기록한다. |

자동 테스트나 CI 패키징을 실환경 확인으로 대체하지 않는다. 실제로 검증한 버전과 장비, 결과는 [작업 로그](log.md)에 기록하고 미검증 상태는 [할 일](tasks.md)에 남긴다.

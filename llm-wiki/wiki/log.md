# 위키 작업 로그

새 항목을 파일 끝에 시간순으로 붙입니다. 주제별 최신 상태는 [인덱스](index.md)를 통해 확인합니다.

## [2026-12-19] 구축 | WorshipSlide v2.3.1 지식 정리

- `f957f0c` 체크아웃의 코드·테스트·Git 이력에서 [구조](architecture.md), [개발 이력](history.md), [결정](decisions.md), [함정](pitfalls.md), [할 일](tasks.md)을 정리했습니다. 검토한 자료를 [원본 목록](../raw/README.md)에 연결했습니다.
- [AGENTS.md](../../AGENTS.md#llm-wiki-운영-규칙)에 시작 전 확인, 작업 마감·인계 전 갱신, 출처와 검증 상태 기록, 문서 점검 규칙을 추가했습니다.
- `npm run test:run` 19개 파일·111개 테스트 통과. `npm exec --offline -- electron-vite build`로 메인·preload·렌더러 번들 생성 성공. Windows 설치 패키지와 PowerPoint·LED 실기기 검증 상태는 [할 일](tasks.md)에 기록했습니다.

## [2026-12-19] 문서 | 코드와 Second Brain을 함께 갱신

- 코드 변경 시 영향을 받는 주제 문서를 같은 커밋에서 수정하고, 커밋 전에 코드 diff와 현재 동작 설명을 대조하는 완료 기준을 추가했습니다. [AGENTS.md](../../AGENTS.md#llm-wiki-운영-규칙) · [인덱스](index.md)
- `npm run test:run` 19개 파일·111개 테스트 통과. 로컬 문서 링크 114개를 확인했습니다. 첫 위키 커밋의 원격 테스트와 빌드도 통과했습니다. [첫 위키 커밋 CI](https://github.com/kangdy25/WorshipSlide/actions/runs/50497317664)

## [2026-12-19] 문서 | 원본과 위키 디렉터리 정리

- 저장소 루트의 위키를 `llm-wiki/wiki/`로 옮기고, 원본 자료 목록을 별도의 `llm-wiki/raw/`에 배치했습니다. [위키 인덱스](index.md) · [원본 자료 목록](../raw/README.md)
- Markdown 10개 파일의 상대 링크 118개와 `git diff --check`를 확인했습니다.

## [2026-12-19] 문서 | 중복 규칙을 원문 링크로 정리

- 제품 범위, UI 요구사항, IPC, 가사 분리, 출력·설치 규격과 위키 운영 규칙을 원문에서 관리하도록 링크를 정리했습니다. 기존 규칙은 원문을 고치고 충돌은 사용자에게 확인하는 기준을 추가했습니다. [AGENTS.md](../../AGENTS.md#llm-wiki-운영-규칙)
- 성경 기본 출력, 성경 24:9 중앙 여백과 배경, 찬양 개별 장 편집, 찬양 색·정렬 옵션은 적용 기준을 사용자에게 확인 중입니다. 규칙과 현재 구현에서 서로 다른 부분은 확인 전까지 유지합니다.

## [2026-12-19] 결정 | 성경 출력과 찬양 편집 기준 확정

- 사용자가 확인한 네 가지 기준을 [성경 출력 규격](../../AGENTS.md#slide-specifications)과 [찬양 워크플로](../../AGENTS.md#lyrics-workflow-rules)에 반영했습니다. [설계 결정](decisions.md)은 해당 규칙을 링크하며, 확인이 끝난 항목은 [할 일](tasks.md)에서 제거했습니다.
- 문서 변경입니다. `npm run test:run` 19개 파일·111개 테스트 통과. Markdown 상대 링크와 `git diff --check`를 확인했습니다.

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

- 사용자가 확인한 네 가지 기준을 당시 `AGENTS.md`에 반영했습니다. 현행 규칙은 [성경 출력 규격](specifications.md#ppt-출력-규격)과 [찬양 워크플로](specifications.md#찬양-워크플로)에 있습니다. [설계 결정](decisions.md)은 해당 규칙을 링크하며, 확인이 끝난 항목은 [할 일](tasks.md)에서 제거했습니다.
- 문서 변경입니다. `npm run test:run` 19개 파일·111개 테스트 통과. Markdown 상대 링크와 `git diff --check`를 확인했습니다.

## [2026-12-20] 문서 | 장기 에이전트 지침으로 개정

| 기존 지침의 성격 | 개정 결과 |
| --- | --- |
| 영구 원칙 | 제품 목적, 회귀 방지, 사용자 데이터·호환성, 보안·IPC, 최소 변경, 한국어, Git·배포 및 Wiki 운영 규칙을 [AGENTS.md](../../AGENTS.md)에 유지했습니다. |
| 완료된 개발 단계 | v2.0.0용 Phase 0–4와 기능별 완료 조건을 일반 작업 절차와 완료 기준으로 대체했습니다. 전환 계획의 근거는 [개발 이력](history.md)과 [이전 지침 원본](../raw/README.md)에 남겼습니다. |
| 오래된 기준 정보 | v1.3.1 시점의 버전·의존성·경로를 작업 지침에서 제거했습니다. [package.json](../../package.json), 실행 코드와 현재 체크아웃을 먼저 확인하도록 했습니다. |
| 제품·기술 상세 | [기능과 PPT 출력](specifications.md), [데이터·IPC 계약](architecture.md#ipc-계약), [자동·수동 검증 기준](verification.md)을 정본으로 지정했습니다. 기존 사용자 합의 네 건과 실환경 인수 검증 범위를 유지했습니다. |
| 중복·차이 | 위키 중복 설명과 예전 제목을 가리키던 링크를 정본으로 연결했습니다. 역본 생략 동작과 Electron·Windows 업데이트의 기존 설정을 [함정](pitfalls.md)에 근거와 함께 기록하고, 검증이 남은 항목은 [할 일](tasks.md)에 유지했습니다. |

- `npm run test:run` 19개 파일·111개 테스트 통과. `./node_modules/.bin/tsc --noEmit --incremental false` 통과. 이 변경은 문서에 한정되며 Windows PowerPoint·설치 업데이트를 직접 검증하지 않았습니다.
- `AGENTS.md`는 161 → 57줄, 15,038 → 7,024바이트입니다. `tiktoken`의 `o200k_base` 기준 3,307 → 1,740토큰으로 약 47% 감소했습니다.

## [2026-12-20] 변경 | 성경 기본 글자 크기와 Wiki 종료 점검

- 성경의 두 출력 비율이 32pt로 시작하도록 변경했습니다. 사용자가 비율별로 조절하는 범위와 찬양 글자 설정은 유지했습니다. [성경 워크플로](specifications.md#성경-워크플로)
- 요청에 따라 현장 송출 장비의 수동 검증 항목을 삭제했습니다. PowerPoint와 설치 업데이트 수동 검증은 유지합니다. [검증 기준](verification.md#수동-검증)
- Codex 작업 종료 시 변경된 코드에 대응하는 Wiki를 안내하는 읽기 전용 Stop 훅을 추가했습니다. [Wiki 종료 점검](verification.md#codex-작업-종료-시-wiki-점검)
- `npm run test:run` 19개 파일·111개 테스트, TypeScript 검사, 임시 Git 저장소의 Stop 훅 시나리오 11건을 통과했습니다.

## [2026-12-20] 변경 | WorshipSlide 프로젝트 스킬 추가

- PPTX 회귀 검증, Wiki 정합성 점검, 릴리스 준비 점검을 저장소 스킬로 추가했습니다. 기존 정책과 상세 명세는 정본 링크로 참조합니다. [스킬 목록](index.md#프로젝트-스킬) · [스킬 작성 지침](../../AGENTS.md#스킬-작성)
- `skill-creator`의 `quick_validate.py`가 세 스킬에서 통과했고, Codex 로컬 스킬 목록에서 모두 활성 상태로 확인했습니다. 기존 화면·PPTX 회귀 테스트 17개도 통과했습니다.

# WorshipSlide LLM Wiki

WorshipSlide의 코드와 개발 이력을 연결한 Second Brain입니다. 첫 정리는 v2.3.1(`f957f0c`)을 기준으로 했습니다. [Second Brain 운영 규칙](../../AGENTS.md#llm-wiki-운영-규칙)

| 문서 | 내용 |
| --- | --- |
| [기능과 PPT 출력 명세](specifications.md) | 제품 범위, UI, 성경·찬양 흐름, 비율·치수·좌표 |
| [프로젝트 구조](architecture.md) | 화면 상태, 데이터·IPC 계약과 PPT 생성 경로 |
| [검증 기준](verification.md) | 자동 회귀 검증, Wiki 동기화 점검, PowerPoint·설치 업데이트 수동 검증 |
| [개발 이력](history.md) | BibleSlide에서 WorshipSlide v2.3.1까지의 주요 변경 |
| [설계 결정](decisions.md) | 출력 기본값, 레이아웃 구현과 설치 데이터 호환성 |
| [개발 중 발견한 함정](pitfalls.md) | 발생 조건, 원인, 작업 시 확인할 테스트 |
| [할 일](tasks.md) | 현재 구현과 초기 요구사항의 차이, 실기기 및 배포 검증 |
| [원본 자료](../raw/README.md) | 코드, 테스트, Git 기록, 프로젝트 문서, Karpathy의 제안 |
| [작업 로그](log.md) | 위키에 반영한 변경과 확인 결과를 시간순으로 기록 |

## 프로젝트 스킬

| 호출 이름 | 작업 |
| --- | --- |
| [`$worshipslide-pptx-regression`](../../.agents/skills/worshipslide-pptx-regression/SKILL.md) | 미리보기, 내보내기 요청, 생성 PPTX의 회귀 검증 |
| [`$worshipslide-wiki-reconcile`](../../.agents/skills/worshipslide-wiki-reconcile/SKILL.md) | Wiki·지침·구현의 차이와 중복 정리 |
| [`$worshipslide-release-readiness`](../../.agents/skills/worshipslide-release-readiness/SKILL.md) | 릴리스 후보의 검증 증거와 미확인 호환성 점검 |

[스킬 자동 호출 평가](skill-invocation-evaluation.md)에 요청별 반복 실험과 결과를 기록합니다.

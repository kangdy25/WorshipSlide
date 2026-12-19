# WorshipSlide LLM Wiki

WorshipSlide의 코드와 개발 이력을 연결한 Second Brain입니다. 첫 정리는 v2.3.1(`f957f0c`)을 기준으로 했습니다. 세션을 시작할 때 관련 항목과 최근 로그를 읽고 현재 체크아웃과 대조합니다.

| 문서 | 내용 |
| --- | --- |
| [프로젝트 구조](architecture.md) | 제품 범위, 화면 상태, IPC와 PPT 생성 경로 |
| [개발 이력](history.md) | BibleSlide에서 WorshipSlide v2.3.1까지의 주요 변경 |
| [설계 결정](decisions.md) | 제품 경계, 레거시 출력, 레이아웃, 저장과 배포 호환성 |
| [개발 중 발견한 함정](pitfalls.md) | 발생 조건, 원인, 작업 시 확인할 테스트 |
| [할 일](tasks.md) | 현재 구현과 초기 요구사항의 차이, 실기기 및 배포 검증 |
| [원본 자료](../raw/README.md) | 코드, 테스트, Git 기록, 프로젝트 문서, Karpathy의 제안 |
| [작업 로그](log.md) | 위키에 반영한 변경과 확인 결과를 시간순으로 기록 |

원본 자료와 출처 목록은 [`llm-wiki/raw/`](../raw/README.md)에 있습니다. 코드가 바뀌면 영향을 받는 주제 문서를 같은 커밋에 갱신합니다. 예를 들어 PPT 출력 변경은 구조·결정·함정 중 해당 설명과 근거를 고치고, 검증 결과는 작업 로그에서 연결합니다. 자료 반영, 질문 답변, 문서 점검 절차는 [AGENTS.md](../../AGENTS.md#llm-wiki-운영-규칙)에 있습니다.

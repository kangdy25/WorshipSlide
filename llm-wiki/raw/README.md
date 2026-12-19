# 원본 자료

이 폴더에는 사용자가 제공한 자료 중 저장소에 보관할 수 있는 원본을 둡니다. 저장소 코드·테스트·Git 기록과 외부 문서는 원래 위치에 연결합니다. 과거 동작을 인용할 때에는 태그나 커밋을 사용합니다. 원본을 반영하면 [위키](../wiki/index.md) 주제 문서에 근거를 연결하고 [로그](../wiki/log.md)에 반영 내역을 추가합니다.

| 원본 | 확인할 수 있는 내용 |
| --- | --- |
| [AGENTS.md](../../AGENTS.md), [README](../../README.md) | 제품 범위, 초기 요구사항, 현행 사용 방법, 변경과 배포 제약 |
| [v2.3.1 소스 스냅샷](https://github.com/kangdy25/WorshipSlide/tree/v2.3.1), [태그 비교](https://github.com/kangdy25/WorshipSlide/compare/v1.3.1...v2.3.1) | 초기 위키의 코드·이력 기준과 커밋 차이 |
| [앱 설정](../../package.json), [CI 워크플로](../../.github/workflows/main.yml) | 버전, 스크립트, 설치·배포 식별자, CI 빌드 방식 |
| [화면 테스트](../../src/renderer/App.test.tsx), [성경 IPC 테스트](../../src/main/ipc/pptHandler.test.ts), [앱 테스트](../../src/main/index.test.ts), [업데이트 테스트](../../src/main/services/updater.test.ts) | 내비게이션, 저장 결과, 성경 동작, 앱 실행과 업데이트 계약 |
| [레거시 PPT 테스트](../../src/main/utils/generatePPT.output.test.ts), [새 형식 PPT 테스트](../../src/main/utils/newSlideFormats.test.ts) | 실제 생성된 PPTX의 치수, 텍스트, 도형, 배경과 미디어 관계 |
| [Andrej Karpathy의 LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) | 원본 자료, 서로 연결된 위키, 유지 규칙의 구성과 자료 반영·질의·점검 방식 |

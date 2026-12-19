# 원본 자료

WorshipSlide 위키의 근거 자료 목록입니다. [원본 보관 및 자료 반영 규칙](../../AGENTS.md#llm-wiki-운영-규칙)

| 원본 | 확인할 수 있는 내용 |
| --- | --- |
| [AGENTS.md](../../AGENTS.md), [README](../../README.md) | 제품 범위, 초기 요구사항, 현행 사용 방법, 변경과 배포 제약 |
| [v2.3.1 소스 스냅샷](https://github.com/kangdy25/WorshipSlide/tree/v2.3.1), [태그 비교](https://github.com/kangdy25/WorshipSlide/compare/v1.3.1...v2.3.1) | 초기 위키의 코드·이력 기준과 커밋 차이 |
| [앱 설정](../../package.json), [CI 워크플로](../../.github/workflows/main.yml) | 버전, 스크립트, 설치·배포 식별자, CI 빌드 방식 |
| [화면 테스트](../../src/renderer/App.test.tsx), [성경 IPC 테스트](../../src/main/ipc/pptHandler.test.ts), [앱 테스트](../../src/main/index.test.ts), [업데이트 테스트](../../src/main/services/updater.test.ts) | 내비게이션, 저장 결과, 성경 동작, 앱 실행과 업데이트 계약 |
| [레거시 PPT 테스트](../../src/main/utils/generatePPT.output.test.ts), [새 형식 PPT 테스트](../../src/main/utils/newSlideFormats.test.ts) | 실제 생성된 PPTX의 치수, 텍스트, 도형, 배경과 미디어 관계 |
| [Andrej Karpathy의 LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) | 원본 자료, 서로 연결된 위키, 유지 규칙의 구성과 자료 반영·질의·점검 방식 |

# 개발 이력

태그와 커밋에서 확인한 변경입니다. 현재 코드 경로는 [프로젝트 구조](architecture.md), 실기기 검증 상태는 [할 일](tasks.md)에 있습니다.

v2.0.0 전환 계획은 기존 앱 감사, 홈·화면 분리, 성경 24:9, 찬양 생성, QA·배포 검토 순서였습니다. 처음 계획의 파일 경로와 의존성 버전, 단계별 요구사항은 [당시 지침 기록](../raw/README.md)에 보존합니다. 자동화와 실환경 검증의 실제 상태는 아래 출시 이력 및 [검증 기록](log.md)과 함께 봅니다.

| 시점 | 변경 |
| --- | --- |
| BibleSlide v1.x | 성경 PPT 전용 앱에 macOS 지원, KoPub 글꼴명 분기, GitHub Releases 업데이트가 추가됐습니다. v1.3.1 시기에 Vitest 기반 회귀 테스트를 보강했고 이어 장 전체 생성·구절 복사·입력 포커스 수정이 들어왔습니다. [v1.1.0](https://github.com/kangdy25/WorshipSlide/tree/v1.1.0) · [v1.3.1](https://github.com/kangdy25/WorshipSlide/tree/v1.3.1) · [장 전체·복사](https://github.com/kangdy25/WorshipSlide/commit/ea67943) |
| 2026-11-23 · v2.0.0 | 홈에서 두 생성기로 진입하는 구조, 별도 찬양 PPT, 성경 24:9 좌우 패널, 출력 비율 UI를 도입했습니다. [구현 커밋](https://github.com/kangdy25/WorshipSlide/commit/5dbc7a4) · [v2.0.0 비교](https://github.com/kangdy25/WorshipSlide/compare/v1.3.1...v2.0.0) |
| 2026-11-30 · v2.1.0 | 성경·찬양에 단색·그라데이션·이미지·MP4 배경과 PPTX 배경 후처리를 추가했습니다. [변경 비교](https://github.com/kangdy25/WorshipSlide/compare/v2.0.0...v2.1.0) |
| 2026-12-01 ~ 04 · v2.1.1–v2.1.2 | 이름을 WorshipSlide로 통일하면서 기존 데이터 폴더를 이어 쓰게 했습니다. 업데이트 확인·다운로드 실패를 시작 흐름에서 처리하고 성경 배경 딤을 조정했습니다. [이름 통일](https://github.com/kangdy25/WorshipSlide/commit/734e658) · [업데이트 오류 처리](https://github.com/kangdy25/WorshipSlide/commit/5f59444) · [성경 딤](https://github.com/kangdy25/WorshipSlide/commit/957e4df) |
| 2026-12-05 · v2.2.0 | 배경 밝기 슬라이더와 찬양 미리보기 배치를 개선했습니다. [변경 비교](https://github.com/kangdy25/WorshipSlide/compare/v2.1.2...v2.2.0) |
| 2026-12-18 · v2.3.0 | 가사 위치 X/Y 조절을 추가하고 색상 팝업 상호작용과 비율별 성경 글자 크기를 개선했습니다. [커밋](https://github.com/kangdy25/WorshipSlide/commit/e48dbe7) |
| 2026-12-19 · v2.3.1 | 가사 기본 Y를 위쪽으로 옮기고 미리보기와 PPT 가사의 세로 정렬을 위쪽에 맞췄습니다. 찬양은 저장 결과를 화면에 표시해 입력을 계속 편집할 수 있고, 넘침 가능성이 있으면 저장 전에 확인을 받습니다. [커밋](https://github.com/kangdy25/WorshipSlide/commit/f957f0c) |

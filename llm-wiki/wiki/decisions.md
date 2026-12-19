# 설계 결정

성경·찬양의 독립 워크플로와 제품 범위는 [AGENTS.md](../../AGENTS.md#mission)에 있습니다.

| 결정 | 이유와 적용 범위 | 근거 |
| --- | --- | --- |
| 성경 기본 출력과 중앙 배치 | [합의한 출력 규격](../../AGENTS.md#slide-specifications) | [공유 레이아웃](../../src/shared/slideLayouts.ts) · [출력 검증](../../src/main/utils/newSlideFormats.test.ts) |
| 찬양 편집, 글자 스타일과 위치 | [합의한 찬양 워크플로](../../AGENTS.md#lyrics-workflow-rules) | [찬양 화면](../../src/renderer/pages/LyricsPage.tsx) · [화면 회귀 테스트](../../src/renderer/App.test.tsx) |
| 배경 이미지 마스터 공유 | 배경 이미지를 마스터에 저장해 여러 장에서 공유합니다. 그라데이션과 MP4 재생 정보는 PPTX 생성 뒤 OOXML에 반영합니다. | [출력 요구사항](../../AGENTS.md#slide-specifications) · [배경 처리](../../src/main/utils/slideBackground.ts) |
| 기존 설치의 데이터 경로 유지 | 패키지 앱의 이전 사용자 데이터 처리와 검증은 [앱 프로필 함정](pitfalls.md#새-체크아웃의-성경-데이터와-앱-프로필)과 [할 일](tasks.md)을 참고합니다. | [설치·배포 식별자 규칙](../../AGENTS.md#immutable-compatibility-constraints) · [이름 통일 커밋](https://github.com/kangdy25/WorshipSlide/commit/734e658) |

현재 구현과 요구사항의 차이는 [할 일](tasks.md), 수정 시 재발하기 쉬운 부분은 [함정](pitfalls.md)에서 추적합니다.

# 설계 결정

성경·찬양의 독립 워크플로와 제품 범위는 [AGENTS.md](../../AGENTS.md#mission)에 있습니다.

| 결정 | 이유와 적용 범위 | 근거 |
| --- | --- | --- |
| 현재 성경·찬양 화면은 24:9가 기본 | `led`·`wide`는 치수를 명시하는 옵션이며, 성경의 `legacy`는 내부 호환 경로로 별도 유지됩니다. | [출력 규격](../../AGENTS.md#slide-specifications) · [레거시 실측](pitfalls.md#같은-169라도-파일의-실제-크기가-다르다) · [공유 레이아웃](../../src/shared/slideLayouts.ts) |
| 성경 24:9는 좌우 복제, 찬양은 가사 상자 한 개 | 성경은 동일한 본문을 같은 방향으로 좌우에 배치하고 가운데에는 성경 텍스트를 두지 않습니다. 현재 패널 사이 간격은 5 in(폭의 6/24)이며, 초기 설계의 약 6.6 in은 검토 목표였습니다. 사용자가 고른 배경은 중앙에도 적용됩니다. 찬양은 X/Y에 따라 슬라이드 경계와 제목 여백 안에서 가사 상자를 조절합니다. | [좌표 계산](../../src/shared/slideLayouts.ts) · [출력 검증](../../src/main/utils/newSlideFormats.test.ts) · [초기 요구사항](../../AGENTS.md#slide-specifications) |
| 배경 이미지 마스터 공유 | 배경 이미지를 마스터에 저장해 여러 장에서 공유합니다. 그라데이션과 MP4 재생 정보는 PPTX 생성 뒤 OOXML에 반영합니다. | [출력 요구사항](../../AGENTS.md#slide-specifications) · [배경 처리](../../src/main/utils/slideBackground.ts) |
| 기존 설치의 데이터 경로 유지 | 패키지 앱의 이전 사용자 데이터 처리와 검증은 [앱 프로필 함정](pitfalls.md#새-체크아웃의-성경-데이터와-앱-프로필)과 [할 일](tasks.md)을 참고합니다. | [설치·배포 식별자 규칙](../../AGENTS.md#immutable-compatibility-constraints) · [이름 통일 커밋](https://github.com/kangdy25/WorshipSlide/commit/734e658) |

현재 구현과 요구사항의 차이는 [할 일](tasks.md), 수정 시 재발하기 쉬운 부분은 [함정](pitfalls.md)에서 추적합니다.

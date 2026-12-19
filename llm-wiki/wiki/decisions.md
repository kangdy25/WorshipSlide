# 설계 결정

| 결정 | 이유와 적용 범위 | 근거 |
| --- | --- | --- |
| 성경과 찬양은 한 앱에 있는 독립 워크플로 | 성경의 기존 입력과 슬라이드 생성 흐름을 유지하면서 찬양 전용 편집과 출력이 가능해야 합니다. 큐, 혼합 덱, 라이브 제어, OBS 연동, 별도 설치 프로그램은 제품 범위 밖입니다. | [저장소 규칙](../../AGENTS.md#mission) · [구현](../../src/renderer/App.tsx) |
| 현재 성경·찬양 화면은 24:9가 기본 | `led` 20×7.5 in과 `wide` 13⅓×7.5 in을 명시적으로 지정합니다. 성경의 `legacy`는 내부 호환 경로로 별도 유지되며, 생성 XML의 실측값은 10×5.625 in입니다. 같은 화면 비율이어도 절대 치수와 고정 좌표가 다릅니다. | [공유 레이아웃](../../src/shared/slideLayouts.ts) · [legacy XML 테스트](../../src/main/utils/generatePPT.output.test.ts) |
| 성경 24:9는 좌우 복제, 찬양은 가사 상자 한 개 | 성경은 동일한 본문을 같은 방향으로 좌우에 배치하고 가운데에는 성경 텍스트를 두지 않습니다. 현재 패널 사이 간격은 5 in(폭의 6/24)이며, 초기 설계의 약 6.6 in은 검토 목표였습니다. 사용자가 고른 배경은 중앙에도 적용됩니다. 찬양은 X/Y에 따라 슬라이드 경계와 제목 여백 안에서 가사 상자를 조절합니다. | [좌표 계산](../../src/shared/slideLayouts.ts) · [출력 검증](../../src/main/utils/newSlideFormats.test.ts) · [초기 요구사항](../../AGENTS.md#slide-specifications) |
| 편집 가능한 텍스트와 전체 배경을 함께 저장 | 본문·가사는 PowerPoint 텍스트로 생성합니다. 이미지는 비율을 유지해 잘라내고 마스터에서 공유합니다. 그라데이션과 MP4 재생 정보는 PPTX 생성 뒤 OOXML에 반영합니다. | [배경 처리](../../src/main/utils/slideBackground.ts) · [찬양 생성](../../src/main/utils/generateLyricsPPT.ts) |
| 기존 설치와 배포 식별자를 유지 | 앱 이름은 WorshipSlide, 앱 ID는 `com.kangdy25.bibleslide`, 배포 대상은 `kangdy25/WorshipSlide`입니다. 패키지 앱에서 기존 `appData/bibleslide`가 있으면 `userData`로 계속 사용합니다. 실설치 업그레이드 검증은 [할 일](tasks.md)에 남겨 둡니다. | [패키징 설정](../../package.json) · [데이터 경로](../../src/main/index.ts) · [이름 통일 커밋](https://github.com/kangdy25/WorshipSlide/commit/734e658) |

현재 구현과 요구사항의 차이는 [할 일](tasks.md), 수정 시 재발하기 쉬운 부분은 [함정](pitfalls.md)에서 추적합니다.

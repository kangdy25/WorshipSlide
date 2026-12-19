# 개발 중 발견한 함정

## 같은 16:9라도 파일의 실제 크기가 다르다

레거시는 PptxGenJS의 암묵적인 기본 레이아웃으로 생성됩니다. `ppt/presentation.xml`의 `p:sldSz`는 `9144000 × 5143500` EMU로, 10×5.625 in입니다. 패키지 갱신이나 출력 경로 공통화 시 [현재 16:9 출력 규격](specifications.md#ppt-출력-규격)과 레거시의 실제 치수, 선 장식, 절당 텍스트 상자를 함께 확인합니다. [레거시 회귀 테스트](../../src/main/utils/generatePPT.output.test.ts) · [신규 비율 테스트](../../src/main/utils/newSlideFormats.test.ts)

## 성경 역본 생략 경로와 파서의 기대값

Preload와 메인 핸들러의 `fetch-verse` 역본 생략값은 `GAE`입니다. 실제 파서는 `개역개정` 같은 표시 이름을 데이터 키로 변환하므로 `GAE`를 받으면 역본 오류를 반환하고 IPC는 이를 오류 문자열 배열로 변환합니다. 정상 화면과 타입 계약은 역본을 명시합니다. IPC 단위 테스트는 파서를 모킹하므로 생략값이 실제 파서에서 처리되는지는 보장하지 않습니다. 계약을 논의할 때 확인할 항목은 [할 일](tasks.md)에 있습니다. [Preload](../../src/preload/index.ts) · [조회 핸들러](../../src/main/ipc/verseHandler.ts) · [실제 파서](../../src/main/utils/parseVerse.ts) · [IPC 테스트](../../src/main/ipc/verseHandler.test.ts)

## 성경 본문의 콜론도 데이터다

구절 조회 결과에는 콜론으로 구분한 메타데이터와 본문이 들어갑니다. 본문에도 콜론이 있으면 단순 분해 후 한 항목만 읽는 경로에서 이후 텍스트가 사라집니다. 현재 `wide`·`led` 경로는 남은 항목을 콜론으로 다시 합칩니다. `legacy`의 기존 처리는 호환 경로에 남아 있습니다. 파서나 포맷 분기를 고칠 때 본문에 콜론이 든 사례를 확인합니다. [성경 IPC](../../src/main/ipc/pptHandler.ts) · [v2.3.0 수정](https://github.com/kangdy25/WorshipSlide/commit/e48dbe7)

## 미리보기와 가사 저장 위치를 함께 변경해야 한다

X/Y 슬라이더는 0–100의 상대값이고 출력은 인치입니다. 가장자리에 가까워지면 가사 상자가 좁아지거나 낮아져 넘침 가능성이 달라집니다. v2.3.1 UI는 X 50, Y 0을 명시하지만 위치가 생략된 이전 요청은 X/Y 50을 사용합니다. 값을 변경할 때 공유 좌표와 미리보기의 위쪽 정렬, PPT `valign`, 넘침 확인을 함께 검사합니다. [좌표](../../src/shared/slideLayouts.ts) · [화면](../../src/renderer/pages/LyricsPage.tsx) · [출력 테스트](../../src/main/utils/newSlideFormats.test.ts)

## 찬양 저장 직후에도 입력이 가능해야 한다

v2.3.1은 찬양 저장 후 네이티브 완료 알림을 화면 내 상태로 교체하고, 가사 넘침에 대한 `window.confirm`도 화면 내 확인으로 바꿨습니다. 제목·가사를 수정하면 기존 넘침 확인을 지웁니다. 저장 성공, 취소, 오류 후 기존 입력이 보존되고 수정 후 다시 저장할 수 있는지 확인합니다. [변경 커밋](https://github.com/kangdy25/WorshipSlide/commit/f957f0c) · [화면 회귀 테스트](../../src/renderer/App.test.tsx)

## 배경 밝기와 PPT 딤 불투명도는 반대로 움직인다

밝기는 검은 딤에 적용하는 투명도입니다. 밝기 100은 딤이 투명하고, 0은 완전히 검습니다. 미리보기의 검은 레이어 불투명도는 `(100 - brightness) / 100`입니다. 기본 밝기 값은 성경 50, 찬양 70입니다. 화면과 실제 PPT의 알파를 같이 비교합니다. [배경 훅](../../src/renderer/hooks/useSlideBackground.ts) · [공유 기본값](../../src/shared/lyrics.ts) · [PPT 딤](../../src/main/utils/slideDeck.ts)

## PPT의 MP4 재생 설정은 생성된 XML 구조에 의존한다

PptxGenJS가 만든 포스터 관계 ID와 텍스트 도형 ID가 충돌할 수 있습니다. 후처리는 해당 ID 충돌을 처리하고 각 슬라이드의 관계를 한 MP4에 연결하며 무음·자동 반복 타이밍을 추가합니다. 그라데이션 각도도 CSS와 DrawingML의 시작 방향 및 단위가 달라 변환합니다. 라이브러리 변경 뒤 ZIP 내 관계와 타이밍을 다시 검사하고 Windows PowerPoint에서 재생을 확인합니다. [후처리](../../src/main/utils/slideBackground.ts) · [구조 검증](../../src/main/utils/newSlideFormats.test.ts) · [수동 검증](tasks.md)

## 새 체크아웃의 성경 데이터와 앱 프로필

- 전체 성경 JSON은 Git에 포함되지 않습니다. 개발 시 필요한 경우 README의 `cp -n src/data/bible.test.json src/data/bible.json`으로 샘플을 준비합니다. 기존 로컬 파일을 보호하고 위키에도 그 데이터를 복사하지 않습니다. [개발 방법](../../README.md#development) · [CI](../../.github/workflows/main.yml)
- 이름만 WorshipSlide로 따라가면 기존 `bibleslide` 데이터 경로를 놓칠 수 있습니다. 패키지 앱은 `app.whenReady()` 전에 기존 경로를 고릅니다. 업데이트는 패키지 앱에서만 확인하고 확인·다운로드 오류는 이벤트에서 기록합니다. [앱 진입점](../../src/main/index.ts) · [업데이트 서비스](../../src/main/services/updater.ts) · [앱 초기화 테스트](../../src/main/index.test.ts)

## Electron과 Windows 업데이트의 기존 설정

현재 창은 `sandbox: false`로 생성됩니다. Windows 자동 업데이트는 기존 무서명 배포 호환을 위해 `verifyUpdateCodeSignature: false`를 명시합니다. 다른 플랫폼에는 이 재정의를 적용하지 않습니다. 이는 현재 구현의 관찰이며, 보안·검증을 더 약화하지 않는 정책과 변경 시 승인 요건은 [AGENTS.md](../../AGENTS.md#electron-보안)에 있습니다. 설치·업데이트 실제 확인 상태는 [할 일](tasks.md)에 있습니다. [창 설정](../../src/main/index.ts) · [업데이트 설정](../../src/main/services/updater.ts) · [업데이트 테스트](../../src/main/services/updater.test.ts)

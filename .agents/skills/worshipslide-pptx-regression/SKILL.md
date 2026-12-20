---
name: worshipslide-pptx-regression
description: WorshipSlide의 성경·찬양 PPTX 출력을 검증한다. 글자 크기, 위치, 비율, 편집 가능한 텍스트, 배경·영상 또는 미리보기와 내보내기 불일치의 회귀를 확인할 때 사용한다.
---

# WorshipSlide PPTX 회귀 검증

저장소 루트에서 [출력 명세](../../../llm-wiki/wiki/specifications.md#ppt-출력-규격)와 [검증 기준](../../../llm-wiki/wiki/verification.md)을 읽는다. 변경이 성경, 찬양, 공유 레이아웃이나 배경 중 어디에 영향을 주는지 가른다. 공유 코드는 양쪽 출력을 확인한다. 기준은 현재 명세, 구현, 변경 전 출력에서 찾는다.

1. **설정의 전달을 추적한다.** 미리보기와 내보내기 요청에서 같은 설정을 쓰는지 확인하고 메인 프로세스의 출력까지 따라간다. 예를 들어 성경 글자 크기를 바꿨다면 두 비율의 초기 표시, 사용자가 조절한 값의 유지, 저장 요청값, 생성된 텍스트 크기를 각각 확인한다. [화면 테스트](../../../src/renderer/App.test.tsx) · [공유 좌표](../../../src/shared/slideLayouts.ts)
2. **변경된 PPTX 구조를 검사한다.** 기존 JSZip 테스트를 우선 재사용한다. 비율은 `ppt/presentation.xml`의 `p:sldSz`, 본문·가사는 슬라이드 XML의 텍스트 노드와 편집 가능한 상자로 확인한다. 배경이나 영상 변경은 미디어 관계와 재생 설정도 본다. 레거시 경로는 같은 비율의 새 출력과 별도로 검증한다. [신규 형식 테스트](../../../src/main/utils/newSlideFormats.test.ts) · [레거시 테스트](../../../src/main/utils/generatePPT.output.test.ts) · [알려진 함정](../../../llm-wiki/wiki/pitfalls.md)
3. **증거를 구분해 보고한다.** 기능·비율, 비교한 값, 테스트 명령과 결과를 정리한다. 모킹한 IPC 요청, 생성 파일의 XML, Windows PowerPoint에서 확인한 결과를 구분한다. 실제 글꼴·줄바꿈·영상 재생을 확인하지 못했다면 미검증으로 표시한다.

진단에 파일이 필요하면 임시 경로와 공유 가능한 샘플 데이터를 사용한다. 검증만 요청받았으면 코드 수정 없이 재현 조건과 근거를 전달한다.

# AGENTS.md — WorshipSlide Repository

## Mission

This repository is the existing BibleSlide Electron application, evolving into **WorshipSlide v2.0.0**. The product is **one desktop application with two independent PowerPoint generators**:

1. **BibleSlide** — preserve the existing Bible verse slide generator and its UI/behavior.
2. **LyricsSlide** — add a separate song-lyrics slide generator inside the same application.

The home screen offers **성경 (BibleSlide)** and **찬양 (LyricsSlide)**. Each workflow independently exports its own editable `.pptx`. There is **no unified worship queue, mixed deck, live presentation controller, OBS integration, cloud backend, or separate LyricsSlide installer**.

## Priority order

1. No regression in existing BibleSlide functionality or UI.
2. Correct, readable PPTX output and faithful aspect ratios.
3. Simple workflow suitable for volunteer church operators.
4. Minimal, well-tested code changes and maintainability.
5. Visual consistency with the existing application.

If an instruction conflicts with these priorities, stop and explain the trade-off before changing existing behavior.

## Confirmed baseline (verify against current checkout)

At planning time, `package.json` reported Electron 37, React 19, TypeScript, PptxGenJS 3.12, electron-vite, Vitest, electron-builder, app version `1.3.1`. Existing relevant files included:

- `src/renderer/App.tsx` — renders existing `Header`, `Sidebar`, `Content`.
- `src/renderer/ui/` — existing BibleSlide interface; preserve as far as possible.
- `src/renderer/contexts/UserSettingsContext.tsx` — Bible-only settings.
- `src/renderer/hooks/usePPTGenerator.ts` — existing generation flow; inspect before edits.
- `src/main/utils/generatePPT.ts` — existing Bible PPT generator.
- `src/main/utils/parseVerse.ts` — Bible parsing; preserve semantics.
- `src/main/ipc/pptHandler.ts` — `generate-slide` IPC handler.
- `src/preload/index.ts` — renderer-to-main `contextBridge` API.
- `src/main/index.ts` — window creation and IPC registration.
- `src/main/services/updater.ts` — update behavior.

These are observations, **not permission to assume the checkout has not changed**. Read files before modifying them.

### Legacy aspect ratio warning

Measure the generated file's actual slide size against the [legacy PPTX baseline](llm-wiki/wiki/pitfalls.md#같은-169라도-파일의-실제-크기가-다르다) and preserve its behavior until the user approves any migration. Add 16:9 and 24:9 modes without silently changing the legacy default.

## Immutable compatibility constraints

- Keep electron-builder `build.appId` exactly `com.kangdy25.bibleslide`.
- Keep GitHub publish destination `kangdy25/WorshipSlide` unless explicitly authorized.
- Preserve existing Bible parsing, Bible versions, input conventions, typography settings, and PPT output semantics.
- Preserve existing UI layout and styling except for the smallest necessary navigation and aspect controls.
- Do not change auto-updater identity, signing behavior, installer identity, or release workflow without investigation and explicit approval.
- Do not overwrite user changes, rewrite history, force push, or introduce unrelated refactors. Publish releases only when authorized.
- Do not rename or move the existing repository as a prerequisite.

## Commits and delivery

- After implementing and verifying a requested change, commit the scoped files and push to the corresponding remote branch. Follow the repository convention `<emoji> [Type] <summary>` with a concise Korean summary, for example `🐛 [Fix] 찬양 저장 후 입력 복구`. Use `🚀 [Release] WorshipSlide <version> <summary>` for a release commit.
- Check remote CI after pushing. Create a tag and publish release assets only when the user requests a release.

## LLM Wiki 운영 규칙

- 이 저장소의 Second Brain은 [LLM Wiki](llm-wiki/wiki/index.md)다. **코드를 변경하는 작업은 영향을 받는 위키 문서까지 함께 갱신해야 완료된다.** 코드와 문서 변경을 같은 커밋에 포함한다.
- 규칙을 추가하거나 변경하기 전에 이 문서와 [위키 인덱스](llm-wiki/wiki/index.md)에서 같은 규칙을 찾는다. 기존 규칙이 있으면 그 본문을 고치고 다른 곳에서는 그 위치에 링크한다. 같은 주제에 서로 다른 지침이나 요구사항과 구현의 차이가 있으면 사용자에게 확인하고, 답을 받기 전까지 그 항목의 기준을 바꾸지 않는다.
- 작업을 시작하면 [위키 인덱스](llm-wiki/wiki/index.md)와 관련 주제, [할 일](llm-wiki/wiki/tasks.md), [로그](llm-wiki/wiki/log.md)의 최근 항목을 읽는다. 현재 동작과 검증 여부는 관련 코드, 테스트 결과, 커밋 또는 사용자 결정으로 확인한다.
- 코드 변경 전후의 차이를 기준으로 위키의 현재 동작, 데이터·IPC 계약, 기본값, 파일 경로, 출력 형식, 오류 처리, 검증 방법 중 영향을 받은 설명을 고친다. 기존 페이지에서 다루지 않는 동작을 추가했다면 적절한 페이지에 설명과 코드·테스트 링크를 넣는다. 주제 문서의 설명도 갱신하고 로그에 작업을 연결한다.
- 작업을 마치거나 인계하기 전에 재사용할 가치가 있는 완료 작업, 제약, 결정과 이유, 검증 결과, 남은 할 일, 디버깅 중 발견한 함정을 관련 위키 문서에 반영한다. 실패하거나 중단된 작업에서 배운 내용과 다음 단계도 남긴다. 코드 변경 없이 얻은 조사 결과에도 적용한다.
- 발견한 함정은 증상, 발생 조건, 확인된 원인, 해결·회피 방법, 재발 확인 방법을 아는 범위에서 기록한다. 결정은 이유와 적용 범위를 남긴다. 할 일은 현재 상태, 차단 요인과 완료 조건을 적는다. 검증에는 실제 명령과 결과를 기록하고 수동 확인 대기와 추정을 구분한다.
- `llm-wiki/raw/`에 보관 가능한 원본 자료를 두고 [원본 목록](llm-wiki/raw/README.md)에 경로와 출처를 기록한다. 저장소 코드·테스트·Git 기록과 외부 문서는 원래 위치에 연결한다. 자료를 반영할 때는 원본을 보존하고 요약과 해석을 `llm-wiki/wiki/`에 작성한다. 토큰, 개인정보, 비공개 대화 전문, 배포 권한이 없는 콘텐츠는 위키에 기록하지 않는다.
- 새 자료나 결론은 관련 기존 문서에 통합하고, 새 페이지가 생기면 인덱스와 상호 링크를 갱신한다. 근거가 충돌하면 출처와 미확인 사항을 적고, 후속 결정으로 대체된 내용은 연결한다. 프로젝트 질문에 답할 때 관련 위키와 원본을 확인하고 재사용할 발견을 환류한다.
- 의미 있는 변경은 [로그](llm-wiki/wiki/log.md) 맨 끝에 `## [YYYY-MM-DD] 작업 유형 | 제목` 형식으로 추가한다. 영향받은 문서와 검증 결과를 연결한다. 전달 전 상대 링크, 인덱스 누락, 상충하거나 오래된 설명을 점검한다. 단순 조회나 일회성 출력은 기록을 생략할 수 있다.
- 커밋 전에 코드 diff와 위키의 관련 설명을 대조한다. 동작이나 위키에서 설명하는 구현이 그대로인 서식 정리 등의 작업은 문서 영향이 없음을 확인하면 된다. 위키의 현재 동작 설명과 코드가 어긋나면 코드·테스트에 근거해 설명을 바로잡고, 요구사항과 구현의 차이가 남으면 [할 일](llm-wiki/wiki/tasks.md)에 기록한다.

## Required UI architecture

- `HomePage`: two accessible options, BibleSlide and LyricsSlide, matching existing design language.
- `BiblePage`: reuse existing components; add only unobtrusive back-to-home navigation and approved output-format controls.
- `LyricsPage`: new interface for title, multiline lyrics, slide segments, preview, background, text style, ratio, and PPT export.
- Simple React state routing is preferred over a new routing dependency if sufficient.
- Bible and Lyrics states/settings must be separate. Do not force lyrics into `UserSettingsContext` or the Bible verse parser.
- Maintain usable layout in the current 1020×720 non-resizable window, unless a change is justified and approved.

## Slide specifications

| Mode | Slide size | Content |
| --- | --- | --- |
| Bible legacy | **Measure current behavior first** | Preserve original output |
| Bible 16:9 | 13.333333 × 7.5 in | Approved 16:9 Bible layout |
| Bible 24:9 | 20 × 7.5 in | Identical non-mirrored Scripture on left and right; dark/empty center |
| Lyrics 16:9 | 13.333333 × 7.5 in | Background full slide; editable lyrics with adjustable position |
| Lyrics 24:9 | 20 × 7.5 in | Background full slide; adjustable lyrics within slide boundaries |

For 24:9, the central 16:9 safe region spans approximately x=3.333333 to 16.666667 inches. Lyrics may extend beyond this region while staying inside the slide. Bible's dark center gap is approximately 6.6 inches as an initial design target, subject to real-device testing. **Never mirror/reverse the Scripture text. Never duplicate lyrics into left and right panels.**

Use explicit PptxGenJS layout definitions. Centralize dimensions and coordinate calculations. Do not stretch a 16:9 slide to 24:9 or reuse legacy fixed-position decorations without recalculation. Keep text as editable PowerPoint text boxes. Preserve image aspect ratios with cover/crop and avoid text overflow/clipping.

## Lyrics workflow rules

- Paste complete lyrics into a multiline editor.
- Split into slides on one or more blank/whitespace-only lines. Normalize CRLF/LF; preserve single newlines within a slide.
- Let users edit each resulting slide and change order, add, or remove segments.
- Do not silently lose manual edits on reparsing; define clear source-of-truth state.
- Show overflow/legibility warnings rather than silently truncating or arbitrarily shrinking text.
- Allow song title, background image or solid color, font family/size/weight/color, alignment, and aspect ratio.
- Provide a per-slide preview reflecting the selected ratio and output layout.
- Output independent `.pptx` with editable text, correct slide order, safe filename, and proper cancellation/error feedback.
- Do not bundle third-party copyrighted lyrics or website photos without permission. Reference visual approach only: `https://kangdy25.tistory.com/182`, `https://kangdy25.tistory.com/181`.

## Electron and security rules

- Keep filesystem access, file dialogs, and PPT writing in Electron main; renderer communicates through narrowly scoped preload `contextBridge` APIs.
- Do not expose generic `ipcRenderer`, arbitrary filesystem access, shell execution, or unrestricted IPC channels to renderer.
- Validate IPC payloads at runtime, including lengths, types, file extensions, image format/size, and user-selected paths.
- Do not introduce remote content, analytics, telemetry, login, or network requirements.
- Do not weaken existing security or auto-update signature checks.
- Handle save cancellation as a normal outcome. Use predictable typed success/failure results.

## Coding discipline

- Prefer minimal diffs. Read call sites and tests before changing a function signature.
- Reuse existing UI and style primitives; avoid wholesale UI redesign or new component frameworks.
- Introduce shared helpers only for genuinely shared behavior (slide dimensions, safe filenames, image fit, result types).
- Keep Bible generation and Lyrics generation logically independent.
- Use TypeScript types for renderer/preload/main contracts and runtime validation at IPC boundaries.
- Do not install dependencies unless needed and justified. Respect existing package manager and lockfile.
- Do not modify unrelated code or run destructive commands on user files.
- Use Korean for UI strings and user-facing progress summaries; code names may remain English.
- Add concise comments for non-obvious coordinate formulas and compatibility constraints.

## Tests and verification

Before coding, run/inspect the current tests and capture a baseline. Use the project's actual scripts (e.g. `npm run test:run`, `npm run build` only after checking package manager and environment). If full packaging is unavailable, run the build stages possible and report limitations.

**Must test:**
- Existing Bible inputs, versions, settings, generated slide count, save/cancel/error flows, and unchanged legacy output.
- Navigation home ↔ Bible and home ↔ Lyrics; separate state/settings.
- Lyrics parser: LF, CRLF, blank lines, multiple blank lines, leading/trailing blanks, empty input, Unicode, repeated chorus.
- Lyrics segment editing/reordering/deletion/addition and exact export order.
- PPTX file dimensions by inspecting `ppt/presentation.xml` `p:sldSz` (or equivalent), slide count, text nodes, image relationships.
- Bible 24:9 duplicated left/right non-reversed text with center empty.
- Lyrics 24:9 respects its adjustable text bounds, full-slide background, and no left/right lyric copies.
- 16:9 lyrics, image cover without distortion, long-line overflow warning, invalid images, cancellation.
- PPT text remains editable (not flattened to images).
- Windows PowerPoint and real 5120×1920 LED/OBS cropping are **manual acceptance checks**; do not claim completion without actual access.
- Existing 1.3.1 → 2.0.0 installer/updater compatibility must be investigated before release.

## Phased workflow

0. **Audit**: inspect repository, `git status`, current AGENTS instructions, baseline tests, actual legacy slide dimensions, and compatibility risks. Report plan and blockers.
1. **Navigation**: add HomePage, BiblePage wrapper, LyricsPage shell; preserve Bible UI. Verify regression.
2. **Bible 24:9**: add explicit layout and mirrored-content placement (duplicated, not reversed). Verify legacy output unchanged.
3. **Lyrics**: parser, segment editor, preview, background/style, independent PPT generator and IPC. Verify outputs.
4. **QA/release readiness**: automated tests, manual validation checklist, branding/updater analysis; version bump/release only with approval.

At the end of each phase, report changed files, observed behavior, exact commands/results, remaining failures, risks, and next phase. Do not claim unrun tests passed. Stop for approval before changing legacy output defaults, release identity, or publishing.

## Definition of done

- Home offers two independent functions.
- Existing BibleSlide is recognizably the same UI and its prior workflows remain functional.
- Bible 24:9 places identical Scripture in both side panels and leaves the middle dark.
- Lyrics 16:9 and 24:9 generate readable, editable PPTX with customizable full-slide backgrounds and centered lyrics.
- Lyrics are correctly split and editable without unintended data loss.
- No mixed worship queue or extraneous features exist.
- Tests and build outcomes are documented; release compatibility risks are resolved or clearly marked pending.

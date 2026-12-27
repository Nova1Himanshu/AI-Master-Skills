# CAP-BROWSER-QA-001

Review **Playwright**, **axe-core**, and existing AI-Master-Skills Foundation browser/QA entries (289 entries in `SKILL_INDEX.json`); identify genuinely missing executable browser-testing capabilities; build a local synthetic web app with independently labeled defective and correct fixtures; run multi-viewport, keyboard, accessibility, runtime/navigation, and visual regression verification using approved system browsers on `D:`; and add only genuinely missing reusable skills and acceptance tests.

## 1. Catalog gap analysis

Out of 289 entries in `SKILL_INDEX.json` prior to this candidate:

- **`playwright`** appeared in 3 entries (`character-animation-qa` manual, `testgrid-product-sources` reference, `testing-course-samples` reference); **`axe`**, **`wcag`**, **`a11y`**, **`visual regression`**, **`viewport`**, and **`console error`** each had **0** matches.
- **Reused existing entries (not duplicated):**
  - `agent-browser` (`reference`) — supervised browser verification discipline and anti-patterns.
  - `qa-acceptance` (`manual`) — Given/When/Then acceptance criteria and Pass/Fail/Blocked handoff format.
  - `automated-regression-verification` (`manual`) — negative controls, independent oracles, and versioned evidence.
  - `web-design-guidelines` (`manual`) — static UI source-code checklist (`vercel-labs/web-interface-guidelines`).
  - `design-critique` (`manual`) — human UX hierarchy, affordance, copy, and flow critique.
  - `character-animation-qa` (`manual`) — animation-specific preview review (kept separate).
- **Genuinely missing capability:** zero catalog entries provided a reusable, local-only **executable** browser QA harness combining functional journeys, 3-viewport responsive checks (overflow + element overlap), real-`Tab` keyboard accessibility checks (focus-visible delta, unreachable clickable controls, focus-trap cycles), local `axe-core` WCAG 2.0/2.1 AA scanning, runtime/navigation checks, deterministic screenshot visual diffing, and labeled TP/FP/FN/TN accuracy calibration.

## 2. Browser & dependency review

### Existing approved system browsers reused (zero browser binary downloads)

| Browser | Path | Version | Role |
| --- | --- | --- | --- |
| Google Chrome | `C:\Program Files\Google\Chrome\Application\chrome.exe` | `160.0.8195.19` | Primary run (`--browser chrome`) |
| Microsoft Edge | `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` | `159.0.4402.78` | Cross-browser verification (`--browser edge`) |

Disk availability verified before installation: `C:\` had `47.26 GB` free vs `D:\` with `179.56 GB` free. All npm cache, dependencies, browser profiles, baselines, screenshots, diffs, and reports reside under `D:\AI-Master-Skills-Browser-QA\capability-runs\cap-browser-qa-001\` (gitignored by `/capability-runs/`). Root `package.json` and `package-lock.json` were not modified.

### Reviewed packages installed on `D:` (`--ignore-scripts --save-exact`)

| Package | Version | License | Repository | Runtime deps | Install scripts | Unpacked size |
| --- | --- | --- | --- | --- | --- | ---: |
| `playwright-core` | `1.66.1` | Apache-2.0 | `microsoft/playwright` | None | None | 14.15 MB |
| `axe-core` | `4.14.1` | MPL-2.0 | `dequelabs/axe-core` | None | None | 3.44 MB |
| `pngjs` | `7.0.0` | MIT | `pngjs/pngjs` | None | None | 0.65 MB |
| `pixelmatch` | `8.0.0` | ISC | `mapbox/pixelmatch` | `pngjs@^7.0.0` | None | 0.04 MB |

On-disk footprint after cleaning temporary probe dirs: `deps/` = `17.44 MB`, `.npm-cache/` = `32.34 MB`, `run-chrome/` = `11.44 MB`, `run-edge/` = `16.8 MB`.

## 3. Synthetic app & independent defect manifest

- **App:** [`capabilities/cap-browser-qa-001/app/server.mjs`](../capabilities/cap-browser-qa-001/app/server.mjs) — **Cedarbrook Community Library (Synthetic Demo)** bound strictly to `127.0.0.1` on an ephemeral port with strict CSP (`default-src 'self'`), zero external assets/CDNs, zero production credentials, and zero real student/patron data.
- **Manifest:** [`capabilities/cap-browser-qa-001/fixtures.json`](../capabilities/cap-browser-qa-001/fixtures.json) — 10 routes:
  - **5 correct (negative-control) routes** (`expectedDefects: []`):
    - `/` (`home-clean`), `/catalog` (`catalog-clean`), `/reserve` (`reserve-clean`), `/fixtures/visual-clean` (baseline repeat control), and `/fixtures/clean-interactive` (specifically crafted to resist false positives: `box-shadow` focus ring, decorative `alt=""`, valid `#anchor` link, contrast-safe muted caption, and Escape-closing accessible modal dialog).
  - **5 intentionally defective routes** (18 independently labeled defects across 8 categories):
    - `/fixtures/visual-regressed` — `VISUAL_REGRESSION` (banner color, missing subtitle, shifted button)
    - `/fixtures/defective-journey` — `JOURNEY_FILTER_BROKEN`, `JOURNEY_RESERVE_NO_CONFIRM`
    - `/fixtures/defective-responsive` — `RESPONSIVE_OVERFLOW_TABLET` (`768×1024`), `RESPONSIVE_OVERFLOW_MOBILE` (`390×844`), `RESPONSIVE_OVERLAP_MOBILE` (`390×844`)
    - `/fixtures/defective-a11y` — `A11Y_IMAGE_ALT`, `A11Y_FORM_LABEL` (placeholder-only input), `A11Y_COLOR_CONTRAST`, `A11Y_ICON_BUTTON_NAME`, `KB_MISSING_FOCUS_INDICATOR`, `KB_UNREACHABLE_CLICKABLE`, `KB_FOCUS_TRAP`
    - `/fixtures/defective-console-nav` — `CONSOLE_ERROR`, `PAGE_ERROR`, `FAILED_FETCH_500`, `BROKEN_LINK_404`, `BROKEN_IMAGE_404`

## 4. Executable runner & security controls

Modules in `capabilities/cap-browser-qa-001/`:

- `guard.mjs` — loopback-only URL allowlist (`127.0.0.1`, `localhost`, `::1`), approved system browser discovery, and `deps/` resolution.
- `network.mjs` — grants one HTTP(S) origin from the base URL. Scheme, hostname and effective port must match. The Node link checker validates each redirect before dialing. Chromium sends loopback traffic through a per-run proxy that validates HTTP requests and HTTPS CONNECT authorities. Use `127.0.0.1` for IPv4 (including `localhost`) and `[::1]` for IPv6.
- `runner.mjs` — uses `launchPersistentContext(profileDir, ...)` (keeping Chromium profiles on `D:`), checks initial requests via `context.route`, enforces the configured origin through a loopback proxy across redirects, blocks service workers and WebSockets, injects local `axe-core/axe.min.js`, tests desktop `1280×720` / tablet `768×1024` / mobile `390×844`, runs real `Tab` focus/trap probes, separates Chromium duplicate resource-load console messages from independent `console.error` bugs, deduplicates failing XHR/fetch reports, and runs functional journeys.
- `visual.mjs` — deterministic `pngjs` + `pixelmatch` PNG comparison with diff overlays.
- `score.mjs` — computes TP, FP, FN, clean-route TN, precision, recall, F1, and clean-route false-positive rate.
- `report.mjs` — generates `report.json` and `report.md` with reproducible steps, screenshot/diff links, and mandatory accessibility-check limitations.
- `cli.mjs` — CLI entrypoint (`--browser chrome|edge|auto`, `--out`, `--deps`, `--url`, `--baseline-dir`, `--manifest`).

## 5. Verification results

### Real-browser accuracy benchmark (Chrome 160 & Edge 159)

| Browser | Routes (clean / defective) | Expected | TP | FP | FN | Clean TN | Precision | Recall | F1 | Clean FPR | External blocked |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Chrome `160.0.8195.19` | 10 (5 / 5) | 18 | **18** | **0** | **0** | **5/5** | **100.00%** | **100.00%** | **100.00%** | **0.00%** | 0 |
| Edge `159.0.4402.78` | 10 (5 / 5) | 18 | **18** | **0** | **0** | **5/5** | **100.00%** | **100.00%** | **100.00%** | **0.00%** | 0 |

Visual regression measurements (identical across Chrome and Edge):

- `visual-clean` (760×313): **0** diff pixels (`0.000%` ≤ `0.50%` threshold) → **NO regression**
- `visual-regressed` (760×311): **101,576** diff pixels (`42.701%` > `0.50%` threshold) → **YES regression**

### Defect caught and fixed during initial run

On the first Chrome run, 17/18 defects were detected with 0 FP and 1 FN:

- `A11Y_FORM_LABEL` (`<input id="unlabeled-search" type="text" placeholder="Search without label">`) was **missed by `axe-core` 4.14.1** because `axe-core`'s `label` rule accepts a non-empty `placeholder` as a fallback accessible name. Added a complementary explicit DOM label-association check (`<label for>`, wrapping `<label>`, `aria-label`, or `aria-labelledby`) rather than weakening the fixture, bringing recall to **18/18 (100%)** with **0 FP**.
- Improved `KB_FOCUS_TRAP` reporting to display human-readable element IDs (`#trap-a <-> #trap-b`) instead of internal `data-qa-key` identifiers (`qa-3 <-> qa-4`).
- Deduplicated repeated HTTP 500 fetch entries in `FAILED_FETCH_500`.

### Visual screenshot inspection

Screenshots and diff overlays from `run-chrome/` were inspected directly:

- `home-clean-mobile.png` — clean single-column mobile layout, readable typography, zero overflow.
- `defective-responsive-mobile.png` — rigid `920px` panel clearly overflows `390×844` and `Download CSV` visibly overlaps `Share Summary`.
- `diff-visual-clean.png` — blank/ghosted baseline (0 diff pixels).
- `diff-visual-regressed.png` — highlights shifted heading, removed subtitle, recolored banner, and shifted primary button.
- `defective-a11y-desktop.png` and `defective-console-nav-desktop.png` — accurately match all seeded defects and broken assets/links.

### Acceptance tests & Foundation checks

- `node --test tests/test_cap_browser_qa.mjs` — **5 passed, 0 failed, 1 skipped** (live E2E gated behind `CAP_BROWSER_QA_E2E=1` because Chromium's own sandbox hits breakpoint `0x80000003` inside the nested Windows command sandbox).
- `CAP_BROWSER_QA_E2E=1 node --test tests/test_cap_browser_qa.mjs` (outside nested sandbox) — verified live end-to-end against Chrome.
- `npm run index:generate`, `npm run validate`, `npm run index:check` — passed for **290 skills** (289 existing + `browser-qa-verification`, `activation: manual`).

## 6. Accessibility-check limitations (mandatory disclosure)

Automated browser and `axe-core` checks **do not establish complete accessibility compliance**:

- Semantic accuracy and usefulness of `alt` text, headings, link labels, and error copy require human judgment.
- Reading order, cognitive clarity, plain-language phrasing, and real assistive-technology announcements require manual testing with screen readers (NVDA, VoiceOver, JAWS).
- Complex ARIA widget interactions beyond basic roles, accessible names, `Tab` traversal, and trap detection require manual APG verification.
- Contrast over gradients, background images, SVG layers, or translucent overlays can land in `axe-core` `incomplete` rather than pass/fail.
- Browser zoom reflow (200%–400%), forced-colors/high-contrast mode, reduced-motion behavior, and real mobile touch gestures require manual testing.

## 7. Candidate scope & preserved controls

- **New reusable skill (passive, `manual` activation only):** [`skills/browser-qa-verification/SKILL.md`](../skills/browser-qa-verification/SKILL.md) + `UPSTREAM.md`.
- **New prototype & acceptance tests:** `capabilities/cap-browser-qa-001/` (`app/server.mjs`, `fixtures.json`, `guard.mjs`, `visual.mjs`, `score.mjs`, `runner.mjs`, `report.mjs`, `cli.mjs`), `tests/test_cap_browser_qa.mjs`, `docs/cap-browser-qa-001.md`.
- **Generated indexes updated:** `SKILL_INDEX.json`, `docs/catalog.md` (via `npm run index:generate`).
- **Preserved untouched:** protected `main`, frozen benchmarks, security controls, root `package.json`/`package-lock.json`, existing skills, and automatic activation settings (no merge, push, or auto-activation performed).
- **Environment note:** inside this worktree, `.git` points to `D:/AI-Master-Skills/.git/worktrees/AI-Master-Skills-Browser-QA`, which is outside the standard sandbox boundary; verify `git status` and `git diff` directly during independent Codex review.

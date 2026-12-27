---
name: browser-qa-verification
description: Run local synthetic browser QA with playwright-core and axe-core — functional journeys, 3-viewport responsive layout, keyboard focus/trap checks, console/network errors, broken navigation, and visual regression diffs with labeled accuracy metrics.
---

# Browser QA Verification

Use this skill for **local, executable browser QA** against synthetic or explicitly authorized loopback web applications. Reuse adjacent Foundation skills instead of duplicating their workflows:

- `agent-browser` — supervised verification discipline, console/network capture expectations, and anti-patterns.
- `qa-acceptance` — Given/When/Then acceptance criteria and Pass/Fail/Blocked handoff structure.
- `automated-regression-verification` — negative controls, independent oracles, and versioned fixture evidence.
- `web-design-guidelines` — static UI source review before or alongside live browser checks.
- `design-critique` — human UX hierarchy, affordance, copy, and flow review.

## 1. Safety & scope guardrails

- **Loopback only.** Validate target URLs against `127.0.0.1`, `localhost`, or `::1`, and intercept browser requests (`context.route`) to abort every non-loopback request.
- **Synthetic data only.** Never use production credentials, real student/patron/customer data, or unattended external-site automation.
- **Reuse approved system browsers.** Prefer `playwright-core` pointing at an already-installed Chrome or Edge binary (`executablePath`) with `launchPersistentContext(profileDir, ...)` rather than downloading extra browser binaries.
- **Keep artifacts off constrained system drives.** Store npm cache, `deps/node_modules`, browser profile directories, screenshots, diffs, and reports on a dedicated data volume (for example `D:\`) and outside Git history (`capability-runs/`).
- **Review dependencies before installation.** Pin exact versions and install with `--ignore-scripts`. Do not modify root lockfiles for isolated capability prototypes.

## 2. Six executable verification layers

1. **Functional user journeys** — Assert end-to-end observable outcomes (filtering, empty states, form validation negative cases, submission confirmation) rather than incidental CSS classes or log strings.
2. **Responsive layouts (3 viewports)** — Test desktop (`1280×720`), tablet (`768×1024`), and mobile (`390×844`). Flag horizontal overflow (`scrollWidth > innerWidth + 1`) and pairwise overlapping visible interactive elements (`area > 64px²` and `> 10%` of the smaller control).
3. **Keyboard accessibility** — Walk the page with real `Tab` presses (so `:focus-visible` matches accurately):
   - Compare focused vs unfocused `outline`, `boxShadow`, `borderColor`, and `backgroundColor` so `box-shadow` focus rings are **not** flagged as false positives.
   - Flag visible non-native clickable elements (`onclick`) missing keyboard focus/activation semantics (`tabindex`, `role`, key handler).
   - Detect repeated 1–2 element `Tab` focus-trap cycles during normal page traversal.
   - Verify accessible modal dialogs open with focus inside, close on `Escape`, and restore focus to the trigger.
4. **Automated WCAG (`axe-core`)** — Inject the local bundled `axe-core/axe.min.js` (no CDN fetches) and execute WCAG 2.0/2.1 A & AA tags (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`). Record `violations` separately from `incomplete` items that need manual review. Pair with an explicit DOM `<label>`/`aria-label`/`aria-labelledby` check because `axe-core` 4.x treats non-empty `placeholder` as a fallback accessible name on its `label` rule (whereas placeholder-only inputs violate persistent-label guidance).
5. **Runtime, network, and navigation** — Capture `console.error`, uncaught `pageerror`, HTTP `>= 400` fetch/XHR failures, broken images (`naturalWidth === 0`), broken internal `<a href>` targets, and missing `#anchor` IDs. Separate Chromium's duplicate `"Failed to load resource"` console message from independent application `console.error` bugs so defects are not double-counted.
6. **Screenshot visual regression** — Compare captures against pinned baseline PNGs using `pngjs` + `pixelmatch`, saving red-highlighted diff overlays. Include a clean-vs-baseline repeat capture to measure visual false positives alongside an intentionally regressed fixture.

## 3. Accuracy calibration (defective + correct fixtures)

Maintain an independent ground-truth manifest (`fixtures.json`) containing **both**:
- Intentionally defective routes labeled by exact defect ID, category, severity, and viewport.
- Correct negative-control routes crafted to resist naive false positives (for example `box-shadow` focus ring, decorative `alt=""`, high-contrast muted text, valid `#anchor` link, clean visual repeat).

Score every run with TP, FP, FN, clean-route true negatives, precision, recall, F1, and clean-route false-positive rate. Do not claim detection reliability without both positive and negative controls.

## 4. Accessibility-check limitations (mandatory disclosure)

Every generated QA report must state clearly that **automated browser and `axe-core` checks alone do not establish complete accessibility compliance**:
- Semantic quality of `alt` text, headings, link labels, and error copy requires human judgment.
- Screen-reader announcements, reading order, cognitive clarity, and complex ARIA widget behavior require testing with real assistive technologies (NVDA, VoiceOver, JAWS).
- Contrast over gradients/images/overlays often lands in `axe-core` `incomplete` rather than pass/fail.
- Zoom/reflow (200%–400%), forced-colors/high-contrast mode, and real mobile touch gestures require manual verification.

## Reference implementation

See `docs/cap-browser-qa-001.md` and `capabilities/cap-browser-qa-001/` in the source repository for the synthetic Cedarbrook Library app, labeled defect manifest, local-only Playwright + axe-core runner, visual diff comparator, confusion-matrix scorer, report generator, and acceptance tests.

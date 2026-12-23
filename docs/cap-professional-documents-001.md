# CAP-PROFESSIONAL-DOCUMENTS-001

Review existing AI-Master-Skills Foundation entries (287 entries in `SKILL_INDEX.json`), `python-docx`, `python-pptx`, and locally installed Office tools; build a minimal prototype generating an editable DOCX school ERP business proposal and an editable PPTX product pitch from synthetic data; verify content, numerical accuracy, file compatibility, security, and rendered visual layout; and add only genuinely missing reusable skills and focused acceptance tests.

## 1. Catalog gap analysis

Out of 287 entries in `SKILL_INDEX.json`:

- **Zero** entries use `python-docx` or `python-pptx`, or provide native Word (`.docx`) / PowerPoint (`.pptx`) generation workflows with reusable templates, charts, consistent styling, and layout/security verification.
- Adjacent entries inspected and **reused (not duplicated)**:
  - `document-extraction-validation` (`manual`) — identifier normalization and exact minor-unit parsing.
  - `spreadsheet-reconciliation-hardened` (`manual`) — untrusted OOXML ZIP bounds, encoding-aware DTD/entity rejection, and formula-safety conventions.
  - `business-data-analytics` (`manual`) — exact integer minor-unit KPI arithmetic.
  - `diagram-design` (`reference`) — editorial palette restraint and visual hierarchy principles.
  - `design-critique` (`manual`) — visual hierarchy, contrast, and consistency review.
  - `simplified-english` (`manual`) — concise, unambiguous prose.
  - `ecc-skills-reference` (`reference`) — passive upstream text only; `frontend-slides` targets HTML decks, `investor-materials` covers narrative structure (not `.docx`/`.pptx` generation), and `nutrient-document-processing` calls a commercial cloud API (excluded).

## 2. Local Office tools & dependency review

### Locally available tools

| Tool | Location / Status | Notes |
| --- | --- | --- |
| Microsoft Word, PowerPoint, Excel (`Office16`) | Installed (`C:\Program Files\Microsoft Office\root\Office16\`) | Used read-only (`AutomationSecurity = 3`) outside the sandbox for PDF and PNG visual rendering. |
| LibreOffice (`soffice.exe`) | Not installed | Cross-platform headless rendering remains unverified on this host. |
| Python `3.13.17` | Installed (`Pillow 13.0.0`, `pypdf 6.21.4`, `numpy 2.5.4`, `pandas 3.1.0`, `pydantic 2.13.4`, `pytest 9.2.0`) | Used directly; `matplotlib` intentionally avoided to save footprint. |
| Node.js `v24.22.3` | Installed | Catalog verification uses the lockfile-pinned Node dependency. |

### Reviewed & installed Python packages (isolated venv on `D:`)

Installed into `capability-runs/cap-professional-documents-001/.venv/` (gitignored, cache on `D:`) using `--only-binary=:all:`:

| Package | Version | License | Direct dependencies / Notes | Security posture |
| --- | --- | --- | --- | --- |
| `python-docx` | `1.2.0` | MIT | `lxml 6.2.1` (BSD-3-Clause), `typing-extensions 4.16.0` (existing) | No recent critical CVEs; legacy XXE (`CVE-2016-5851`) patched since `0.8.6`. |
| `python-pptx` | `1.0.2` | MIT | `lxml 6.2.1`, `Pillow 13.0.0` (existing), `XlsxWriter 3.3.7` (BSD-2-Clause), `typing-extensions` | No direct known CVEs; native charts embed `.xlsx` via `XlsxWriter`. |
| `pypdfium2` | `5.16.0` | BSD-3-Clause / Apache-2.0 (+ PDFium BSD) | Zero mandatory runtime deps; uses existing `Pillow` for PDF-to-PNG conversion | Pre-built Windows wheel; used offline to inspect Word-exported PDF pages. |

Disk check confirmed `D:` has ~194 GB free (vs ~52 GB on `C:`); all venv, pip cache, templates, generated samples, PDFs, and PNG renders reside under `D:\AI-Master-Skills-Professional-Documents\capability-runs\cap-professional-documents-001\`.

## 3. Prototype & reusable skills

### Prototype modules (`capabilities/cap-professional-documents-001/`)

- `data.py` — single source of truth (**synthetic only**): **Oakridge Valley Public School** (1,450 students across 3 wings, 92 teachers, 28 admin staff) and **CampusPulse ERP** by **Northstar EduSystems (Synthetic Demo)**. All monetary math uses exact integer USD cents.
- `theme.py` — shared executive visual tokens (`Calibri`, deep navy `#1B365D`, terracotta accent `#C05621`, forest teal `#1E6F5C`, neutral surfaces).
- `charts.py` — 2x-supersampled `Pillow` chart renderer emitting crisp 300-DPI PNG charts for DOCX embedding (avoids heavy `matplotlib` dependency).
- `templates.py` — reusable US Letter `.docx` template (Heading 1–3 with `keep_with_next`, running header/footer, `PAGE`/`NUMPAGES` XML fields, cleared default center tab stops) and 16:9 `.pptx` template.
- `generate_docx.py` — 8-page editable business proposal (`school-erp-proposal.docx`) with fixed-width tables, repeating headers (`w:tblHeader`), `cantSplit`, callouts, KPI strips, and 2 embedded high-DPI PNG charts.
- `generate_pptx.py` — 10-slide editable widescreen pitch deck (`school-erp-pitch.pptx`) with native editable OOXML charts (backed by embedded `.xlsx` workbooks), native tables, speaker notes on every slide, and consistent header/footer chrome.
- `verify.py` — audits ZIP bounds, paths, macros, external relationships, and XML in the outer packages and both embedded PowerPoint chart workbooks. Allows only the native chart workbook filenames under `ppt/embeddings/` and rejects further embedded objects. Also checks Office structure, financial totals, cached PowerPoint chart series, slide bounds, chart/table overlap, and text clipping heuristics.
- `render_office.ps1` & `render_pdf_pages.py` — read-only local Microsoft Word/PowerPoint export + offline `pypdfium2` PDF-to-PNG conversion.
- `run_prototype.py` — end-to-end generator + verifier emitting JSON report with SHA-256 hashes.

### New reusable skills (passive instructions only, no auto-activation)

1. [`skills/professional-docx-authoring/SKILL.md`](../skills/professional-docx-authoring/SKILL.md) (+ `UPSTREAM.md`)
2. [`skills/executive-pptx-authoring/SKILL.md`](../skills/executive-pptx-authoring/SKILL.md) (+ `UPSTREAM.md`)

### Generated editable sample artifacts (gitignored under `capability-runs/`)

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| `proposal-template.docx` | 38,923 | `6c7c222bd16ef5c1014f6a6a1bb206d2a0ebfa4d217a67cd6b524ceed7b109cd` |
| `pitch-template.pptx` | 27,548 | `9bcbe669fdd3910c1cf24304ad7b2bcc4b75f885ca0ed09ef8bc242a84e2ae73` |
| `school-erp-proposal.docx` | 233,141 | `349b1b23c691a1d9299e2a8422aecca6b3f2ab2357b15117ed8316dad4dafbfc` |
| `school-erp-pitch.pptx` | 81,829 | `b233cc2df710c486392f141519003eec1e269472925828464ee33cda7f66e73c` |

Independent acceptance matched all four SHA-256 hashes and byte sizes to the delivered files. All four files were edited, saved, and reopened in memory using `python-docx` and `python-pptx`. The source line items were summed independently and compared with the Word and PowerPoint tables and charts. The two PowerPoint charts’ embedded worksheet cells matched their cached series and categories.
- Students (Year 1): `1,450` (Primary 620 + Middle 460 + Senior Secondary 370)
- Annual Cost (Y1 / Y2 / Y3 / 3-Yr): `$46,900` / `$31,800` / `$33,100` / `$111,800` (includes `$16,000` one-time onboarding)
- Projected Savings (Y1 / Y2 / Y3 / 3-Yr): `$49,500` / `$70,500` / `$75,000` / `$195,000`
- Net Benefit (Y1 / Y2 / Y3 / 3-Yr): `$2,600` / `$38,700` / `$41,900` / `$83,200`
- 3-Yr Simple ROI: `74.4%` · Estimated Payback: `11 months`

The payback estimate charges the $16,000 onboarding cost at month zero and spreads Year 1 recurring costs of $30,900 and projected benefits of $49,500 evenly across 12 months. The model includes the value of staff time reallocated to other work in projected benefits. It uses a $1,550 monthly net benefit, leaving a $500 deficit after month 10 and a $1,050 surplus after month 11. The chart shows year-end values and the upfront cost. The month-11 estimate depends on the monthly timing assumption.

## 4. Verification results

### Automated verification & acceptance tests

- `run_prototype.py` → **`Overall pass: True`** (0 errors, 0 warnings across 17 DOCX checks and 18 PPTX checks).
- `pytest tests/test_cap_professional_documents.py -v` → **`9 passed, 1 warning in 34.70s`** (upstream `anyio` deprecation on pytest 9.2):
  - Canonical integer-cent math invariants
  - End-to-end DOCX + PPTX structural, security, math, and layout verification
  - Reusable template test with custom school (`Cedar Crest Academy`)
  - Negative security tests: external link (`TargetMode="External"`), VBA macro (`vbaProject.bin`), unexpected OLE embedding (`oleObject1.bin`), ZIP path traversal (`../escape.xml`), UTF-16 DTD/ENTITY injection
  - Tampered pricing total (`+$1`) detection in both DOCX and PPTX
- Independent acceptance passed all 21 focused tests, including the original nine. The new cases cover clean chart workbooks and rejection of macro parts and content types, external relationships with and without `TargetMode`, traversal, backslashes, case-insensitive duplicate paths, unexpected embeddings, DTD declarations, excessive compression, and invalid ZIPs.

### Local Office visual rendering & inspection

Both final outputs were rendered locally using Microsoft Word and PowerPoint (`Office16`, read-only, `AutomationSecurity = 3`). The 8-page Word PDF was converted to PNG via `pypdfium2`. Independent acceptance reviewed all eight page renders and ten slide renders for clipping, overlap, pagination, and chart legibility. A fresh read-only Windows Office render matched the delivered images pixel for pixel.

Defects caught and fixed during verification:
1. `verify.py` allowlist regex initially missed `python-pptx`'s `Microsoft_Excel_Sheet*.xlsx` naming → updated and re-verified.
2. PPTX clipping heuristic flagged Slide 9 risk title box and Slide 10 step numeral box (`01`–`04`) → expanded heights and adjusted font spacing; re-verified to **0 heuristic warnings**.
3. Visual inspection caught Slide 7 X-axis label (`Day 0 (Setup)`) colliding with `-$16,000` data label → moved category axis labels to `XL_TICK_LABEL_POSITION.LOW`; re-rendered and confirmed clean separation.
4. Visual inspection caught DOCX footer tab jumping to Word's default center tab stop (`4680` dxa) instead of flush right → cleared default `4680`/`9360` tabs; confirmed `Page 2 of 8`–`Page 8 of 8` align flush right.
5. Visual inspection caught orphan table header on DOCX page 3 and split bullets on page 7/8 → added clean page breaks before Sections 03, 05, and 07 and resized embedded charts to `6.45"` wide; all 8 pages now visually balanced with zero orphans.

## 5. Limitations & unverified items

- **DOCX charts are static 300-DPI PNGs** (rendered via `Pillow`) because `python-docx` lacks a high-level native editable Word chart API. PPTX charts **are** native editable OOXML charts backed by embedded `.xlsx` workbooks.
- **Cross-platform rendering unverified:** visual inspection used Microsoft Office `Office16` on Windows. LibreOffice Writer/Impress and Google Docs/Slides rendering were not tested.
- **OS locale number formatting in PowerPoint charts:** native `$#,##0` tick labels render using the host OS locale (e.g., `$1,10,000` on `en-IN` Windows settings) rather than fixed `en-US` grouping.
- **Headless Word COM reliability:** terminating a hung `WINWORD.EXE` process forced recovery state during one intermediate retry; closing cleanly via `$doc.Close([ref]$false)` and `$word.Quit()` succeeded cleanly on the final render.
## 6. Catalog registration and review

- Foundation `main`, frozen benchmarks, existing security controls, and disabled operational learning are untouched.
- Both skills are registered for manual use. The prototype uses synthetic data and local tooling.
- Catalog validation and index freshness checks passed for 289 entries. The full Foundation suite passed all 171 tests on the Windows host.
- Candidate paths added on this branch/worktree:
  - `capabilities/cap-professional-documents-001/` (`data.py`, `theme.py`, `charts.py`, `templates.py`, `generate_docx.py`, `generate_pptx.py`, `verify.py`, `render_office.ps1`, `render_pdf_pages.py`, `run_prototype.py`)
  - `skills/professional-docx-authoring/` (`SKILL.md`, `UPSTREAM.md`)
  - `skills/executive-pptx-authoring/` (`SKILL.md`, `UPSTREAM.md`)
  - `tests/test_cap_professional_documents.py`
  - `docs/cap-professional-documents-001.md`

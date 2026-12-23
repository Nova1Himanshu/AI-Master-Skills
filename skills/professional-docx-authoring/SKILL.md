---
name: professional-docx-authoring
description: Use when generating editable Word (.docx) business proposals, formal reports, or client deliverables with reusable templates, consistent typography, structured tables, charts, and security/layout verification.
---

# Professional DOCX Authoring

Generate clean, editable Microsoft Word (`.docx`) documents with `python-docx` rather than writing custom OOXML zip engines. Reuse existing catalog skills for adjacent concerns:

- `document-extraction-validation` — identifier normalization and exact minor-unit parsing.
- `spreadsheet-reconciliation-hardened` — untrusted archive bounds, encoding-aware DTD/entity rejection, and formula-safety conventions.
- `business-data-analytics` — exact integer minor-unit KPI arithmetic.
- `simplified-english` — concise, unambiguous prose for executive readers.

## 1. Template-first workflow & single source of truth

1. Build or load a reusable `.docx` template defining page size, margins, `Normal` / `Heading 1–3` styles, running header, running footer (`PAGE` / `NUMPAGES` XML fields), and `different_first_page_header_footer = True` so cover pages stay uncluttered.
2. Keep all numeric inputs, totals, and metadata in **one canonical data module** using **exact integer minor units** (cents/paise). When producing a companion `.pptx` deck, both generators must consume the same canonical dictionary.
3. Choose fonts confirmed installed on the target system (e.g., `Calibri` / `Segoe UI`) so Word/LibreOffice line wraps match layout checks.

## 2. Structural & visual layout rules

- **Heading hierarchy:** apply real Word `Heading 1`, `Heading 2`, `Heading 3` styles with `keep_with_next = True` so headings never strand at the bottom of a page.
- **Tables:** set explicit `w:tblLayout="fixed"`, `w:tblGrid`, and per-cell `w:tcW`; repeat headers on page breaks (`w:tblHeader`); forbid split rows (`w:cantSplit`); right-align numeric columns; add subtle horizontal rules and zebra shading rather than heavy full grids.
- **Charts:** `python-docx` does not provide a high-level native editable Word chart API. Embed crisp 300-DPI PNG charts (for example, 2x supersampled with `Pillow` + `LANCZOS` downsampling) with explicit figure captions, legend outside the plot area, and direct value labels matching the proposal tables. Disclose static PNG charts explicitly in limitations.
- **Visual restraint:** use one primary color, one restrained focal accent, and neutral slate/gray surfaces from a shared theme token object. Label synthetic or draft data prominently on the cover page and running footer.

## 3. Mandatory pre-delivery verification

Treat every generated `.docx` as an untrusted OOXML archive before delivery:

1. **Archive & security:** verify valid ZIP, bounded member count/uncompressed bytes/compression ratio, safe relative paths (no `..`, drive letters, or backslashes), zero macros (`vbaProject`, macro content types), zero unexpected embedded OLE objects, zero `TargetMode="External"` links or unintended URL relationships, and zero `<!DOCTYPE`/`<!ENTITY` declarations across decoded XML parts.
2. **Structure & math:** reopen with `python-docx`, confirm headings/tables/images/page-number fields exist, independently sum numeric columns, and verify totals match the canonical integer-cent source of truth.
3. **Visual rendering:** render via local read-only Microsoft Word (`AutomationSecurity = 3`) or LibreOffice to PDF, convert PDF pages to PNG (e.g., `pypdfium2`), and inspect every page visually for clipped text, awkward page breaks, orphan headings, misaligned columns, and whitespace balance. Explicitly report any unverified visual checks.

## Reference implementation

See `docs/cap-professional-documents-001.md` and `capabilities/cap-professional-documents-001/` in this repository for the reusable template builder, synthetic school ERP proposal generator, Pillow chart renderer, independent verifier, and `tests/test_cap_professional_documents.py`.

---
name: executive-pptx-authoring
description: Use when generating editable widescreen PowerPoint (.pptx) product pitches, board briefings, or executive decks with reusable templates, native editable charts, consistent styling, speaker notes, and clipping/security verification.
---

# Executive PPTX Authoring

Generate clean, editable 16:9 PowerPoint (`.pptx`) presentations using `python-pptx` (with `XlsxWriter` for native editable chart workbooks) rather than custom OOXML engines. Reuse existing catalog skills for adjacent concerns:

- `document-extraction-validation` — identifier normalization and exact minor-unit parsing.
- `spreadsheet-reconciliation-hardened` — untrusted archive bounds and encoding-aware XML/DTD safety.
- `business-data-analytics` — exact integer minor-unit KPI arithmetic.
- `design-critique` — visual hierarchy, contrast, and consistency review.

## 1. Template-first workflow & single source of truth

1. Build or load a reusable 16:9 (`13.333" x 7.5"`) `.pptx` template and define shared theme tokens (primary, restrained accent, secondary, neutral ink, muted gray, surface, hairline border, and locally installed font family).
2. Drive every table, headline stat, and native chart from the **same canonical integer-cent data source** used by any companion `.docx` proposal.
3. Add concise speaker notes to every slide covering key talking points, data assumptions, and synthetic/draft disclaimers.

## 2. Native charts, typography & slide hygiene

- **Native editable charts:** prefer `slide.shapes.add_chart(...)` with `CategoryChartData` so stakeholders can right-click → *Edit Data* in PowerPoint via the embedded `.xlsx` workbook. Style axis ticks, data labels, legend placement, and gridlines explicitly so labels never overlap bars or lines.
- **Spatial budget & typography floor:** reserve top chrome (`0–1.4"`), content zone (`1.6–6.75"`), and bottom footer (`6.95–7.35"`) with `>= 0.6"` horizontal margins. Keep slide titles `>= 24 pt`, body/table text `>= 10.5–12 pt`, and subtle footer/captions `>= 9 pt`.
- **Anti-clutter rules:** no drop shadows, no stacked generic cards without clear hierarchy, one focal accent color reserved for key numbers or headline paths, and explicit `synthetic` / `draft` labeling on cover and footer.

## 3. Mandatory pre-delivery verification

Treat every generated `.pptx` as an untrusted OOXML archive before delivery:

1. **Archive & security:** verify valid ZIP, bounded member count/expanded bytes/compression ratio, safe relative paths, zero VBA macros, zero unexpected embeddings (allow only `ppt/embeddings/Microsoft_Excel_Sheet*.xlsx` / `Microsoft_Excel_Worksheet*.xlsx` generated for native charts), zero `TargetMode="External"` links or unintended external URLs, and zero `<!DOCTYPE`/`<!ENTITY` declarations.
   Audit each allowed chart workbook as an OOXML package under the shared archive limits. Check its paths, content types, XML, and relationships before opening the presentation. Reject additional embedded objects.
2. **Cross-document math:** inspect native PowerPoint table cells and `chart.series[i].values` from the reopened `.pptx`. Compare chart categories and values with the embedded worksheet cells and confirm exact agreement with the canonical integer-cent data.
3. **Bounds, overlap & clipping checks:** verify every shape sits inside slide bounds, check distinct tables/charts for overlap, and estimate wrapped text height with real font metrics (`Pillow`) to catch potential vertical clipping.
4. **Visual rendering:** export every slide to PNG via local read-only PowerPoint (`AutomationSecurity = 3`, `Slide.Export`) or LibreOffice Impress, then inspect every slide image for clipping, overlapping labels, chart truncation, contrast, and alignment. Report any unverified slides explicitly.

## Reference implementation

See `docs/cap-professional-documents-001.md` and `capabilities/cap-professional-documents-001/` in this repository for the reusable PPTX template builder, 10-slide synthetic school ERP pitch generator, independent verifier, Office COM render script, and `tests/test_cap_professional_documents.py`.

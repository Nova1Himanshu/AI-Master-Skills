# CAP-DOCUMENT-INTELLIGENCE-001

Review **Microsoft MarkItDown**, **Docling**, and **ExcelJS** against the existing AI-Master-Skills catalog (284 entries), identify genuinely missing document-processing and spreadsheet capabilities, and validate an isolated zero-cloud synthetic prototype with deterministic acceptance tests.

## 1. Catalog gap analysis

Out of the 284 catalog entries in `SKILL_INDEX.json`, **zero** entries provide PDF parsing/extraction, Office document conversion, `.xlsx` spreadsheet I/O, or cross-document financial/record reconciliation. Adjacent entries (`sarif-parsing`, `doc-maintenance`, `wiki-ingest`, `wiki-lint`, `modern-python`, `engineering-benchmark-design`, `automated-regression-verification`) cover JSON static-analysis logs, Markdown wikis, and general engineering methodology, leaving binary/tabular document intelligence uncovered.

## 2. Upstream tool review (provenance, licensing, dependencies, security posture)

| Tool | Upstream & License | Dependencies / Footprint | Security posture & review notes | Disposition |
| --- | --- | --- | --- | --- |
| **Microsoft MarkItDown** | [`microsoft/markitdown`](https://github.com/microsoft/markitdown) — MIT | Python 3.10–3.14; optional extras (`[pdf]`, `[xlsx]`, `[docx]`, `[pptx]`, `[all]`). | Executes local file I/O with full process privilege. Generic `.convert()` accepts URLs and local paths; untrusted inputs should be restricted to `convert_local()`/`convert_stream()` in isolated processes. | **Optional adapter (not auto-installed).** Guidance captured in `document-extraction-validation`. |
| **Docling** | [`docling-project/docling`](https://github.com/docling-project/docling) — MIT | Python 3.10+; Pydantic v2, PyTorch/Transformers/Accelerate, optional OCR backends, large local model cache. | Documented hardening includes bounded image/table handling and archive extraction checks; verify exact release advisories against the primary GitHub security tab before pinning in production. | **Optional adapter (not auto-installed).** Heavy footprint unnecessary for text-native forms/PDFs. |
| **ExcelJS** | [`exceljs/exceljs`](https://github.com/exceljs/exceljs) — MIT | Node.js; pulls transitive archive/utility packages that should be audited before use. | Untrusted `.xlsx` parsing carries well-known risk classes (decompression bombs, prototype pollution via unsafe object merges, path traversal on file paths, and sparse-dimension memory exhaustion). Verify current upstream maintenance and advisories before adopting. | **Held / excluded from `package.json`.** Prototype uses a bounded stdlib OOXML subset (`safe_ooxml.py`). |

> [!NOTE]
> Specific third-party CVE identifiers are intentionally omitted until verified against primary vendor/NVD advisories and pinned dependency lockfiles.

## 3. Supported formats and explicit limitations

- **Verified reconciliation capability:**
  - **Structured admission forms & statement records:** UTF-8 key-value records (`Key: Value`) with strict unique-key enforcement (duplicate keys in a single document are rejected as ambiguous).
  - **Spreadsheets (`.xlsx`):** Minimal OOXML ZIP subset supporting `inlineStr`, shared strings (`s`), booleans (`b`), finite numeric values (`n` / untyped numeric), and empty cells.
  - **Explicitly rejected:** Legacy/binary/macro formats (`.xls`, `.xlsb`, `.xlsm`), formula cells (`<f>`), formula string results (`t="str"`), error cells (`t="e"`), date cells (`t="d"`), **date/time-formatted numeric cells** (via `xl/styles.xml` built-in/custom `numFmts` and `cellXfs`), unknown cell types, non-finite floats (`NaN`/`Inf`), illegal XML 1.0 control characters, sheet names >31 chars or with forbidden Excel characters (`\ / ? * : [ ]`), duplicate cell references, and DTD/ENTITY declarations across UTF-8, UTF-16LE/BE, UTF-32LE/BE, ASCII, and Latin-1 encodings.
  - **Ambiguous financial records rejected:** duplicate keys inside one record, conflicting duplicate `statement_id` entries, conflicting duplicate ledger rows, mixed currencies for the same student, and total waivers exceeding gross due.
  - **Allocation bounds:** `OoxmlLimits` enforces member count, per-entry and total *actual* expanded bytes, compression ratio, max rows, max columns, and max dense bounding-matrix cell product (`max_cells_per_sheet`).
- **Runtime.** The OOXML module uses the Python 3.10+ standard library. The structured reconciliation core also requires Pydantic v2. The experimental PDF wrapper and its benchmark require `pypdf`. The focused tests require pytest.

- **Monetary arithmetic:** Exact integer minor units (**paise**, 1/100 unit) for all parsing, aggregation, waiver/late-fee math, and comparison. Inputs with more than 2 decimal places or non-finite values are rejected. Multiple distinct fee statements per student are keyed by `statement_id` and aggregated without silent overwrites. `Discrepancies` records the signed statement-minus-ledger payment difference in integer paise independently of the outstanding balance.
- **Experimental / explicitly excluded from accepted capability — PDF extraction (`extract_pdf_text`):**
  - Separated from the verified structured reconciliation core (`reconcile_structured_records()`).
  - `extract_pdf_text()` uses cooperative in-process Python checks (`file_size`, `page_count`, `text_bytes`, per-page elapsed time, and `tracemalloc` delta). Hard OS-level memory and execution-time enforcement are **not** demonstrated on Windows, so PDF extraction remains experimental and excluded from the accepted capability. Scanned/image-only and encrypted PDFs are not supported.

## 4. Isolated prototype & verification

Prototype location: `capabilities/cap-document-intelligence-001/` (`safe_ooxml.py`, `fixtures.py`, `pipeline.py`, `run_benchmark.py`). Zero modifications to `package.json`, `package-lock.json`, `main`, release tags, or frozen benchmarks.

```powershell
python capabilities/cap-document-intelligence-001/run_benchmark.py --out <scratch-dir> --repeats 5
pytest tests/test_cap_document_intelligence.py -v
```

Reusable skills authored (passive instructions only, zero auto-activation):
1. [`skills/document-extraction-validation/`](../skills/document-extraction-validation/SKILL.md)
2. [`skills/spreadsheet-reconciliation-hardened/`](../skills/spreadsheet-reconciliation-hardened/SKILL.md)

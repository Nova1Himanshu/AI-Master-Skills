---
name: document-extraction-validation
description: Validate local UTF-8 key-value admission forms and fee statements, normalize identifiers, and prepare exact integer-paise records for reconciliation.
---

# Document extraction and validation

Use this skill when turning local UTF-8 key-value admission forms and fee statements into validated, normalized records for downstream reconciliation or reporting.

## 1. Choose the smallest safe parser

| Document profile | Recommended local option | Trade-off & limits |
| --- | --- | --- |
| UTF-8 key-value admission forms and fee statements | Strict key-value parser and Pydantic v2 | Verified structured workflow on Python 3.10+. |
| Mixed Office/HTML/PDF to Markdown for LLM ingestion | Optional `microsoft/markitdown` (`markitdown[pdf,xlsx]`, MIT) | Runs with local process privilege. Restrict untrusted inputs to `convert_local()`/`convert_stream()` in isolated processes. |
| Complex multi-column/scanned/table-heavy PDFs | Optional `docling-project/docling` (MIT) | Stronger layout/OCR fidelity, but requires PyTorch and large local model downloads. Verify pinned release advisories before deploying. |

Never auto-install optional parsers or download model weights during catalog inspection or CI.

## 2. Normalize and key records accurately

- Trim whitespace and collapse internal spaces on names and programs.
- Canonicalize primary keys (such as `student_id`) and invoice/statement identifiers (`statement_id`) to uppercase stripped strings.
- **Key statements by `statement_id`, never by `student_id`**, so multiple statements or installments per student are aggregated rather than silently overwritten. Flag duplicate `statement_id` entries explicitly.
- Parse currency amounts into **exact integer minor units (paise/cents)** via `Decimal` and reject values with more than 2 decimal places, negative values where disallowed, or non-finite numbers (`NaN`/`Inf`).
- Normalize emails to lowercase and validate syntax and ISO dates (`YYYY-MM-DD`).

## 3. Separate experimental PDF extraction from verified reconciliation

- Keep PDF extraction separated from the verified structured reconciliation core (`reconcile_structured_records`).
- Do **not** claim hard OS-level PDF memory or execution-time enforcement unless independent tests on the target OS demonstrate hard termination/isolation. Cooperative in-process checks (`tracemalloc`, per-page timers) are best-effort only; treat PDF parsing as experimental and excluded from verified guarantees on Windows for this capability. The experimental wrapper requires `pypdf`. Route accepted workflows directly to `reconcile_structured_records` with validated structured inputs.
- Reject encrypted PDFs explicitly rather than failing ambiguously or attempting bypasses.
- Never send real PII or production records to cloud extraction APIs.
- Reject ambiguous records explicitly: duplicate keys within one document, conflicting duplicate `statement_id`s, mixed currencies for one student, conflicting duplicate ledger rows, and waivers exceeding gross due.

## Reference implementation

See `docs/cap-document-intelligence-001.md` in the source repository for the supported format boundaries, prototype implementation, and deterministic acceptance tests.

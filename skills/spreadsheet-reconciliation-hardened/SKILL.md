---
name: spreadsheet-reconciliation-hardened
description: Reconcile multi-source records into Excel-compatible multi-sheet OOXML (.xlsx) workbooks with encoding-aware DTD rejection, bounded allocations, strict cell semantics, and formula-injection defense.
---

# Hardened spreadsheet reconciliation

Use this skill when reading untrusted `.xlsx` ledgers, reconciling records across multiple sources (structured forms, structured statements, and spreadsheets), and exporting auditable Excel workbooks without introducing unreviewed dependencies.

## 1. Library selection & format boundaries

- Evaluate untrusted `.xlsx` parsing libraries against well-known risk classes before adoption: decompression bombs, unsafe object merges (prototype pollution), path traversal on file paths, and sparse-dimension memory exhaustion. Verify current upstream maintenance and primary security advisories before adding any dependency.
- For minimal tabular read/write workflows, prefer a narrowly scoped, bounded OOXML (`zipfile` + XML) subset over large third-party packages.
- **Supported subset:** `.xlsx` OOXML ZIP workbooks containing `inlineStr`, shared string (`s`), boolean (`b`), finite numeric (`n` / untyped numeric), and empty cells.
- **Explicitly reject:** `.xls`/`.xlsb`/`.xlsm`, formula cells (`<f>`), formula string results (`t="str"`), error cells (`t="e"`), date cells (`t="d"`), numeric cells with recognized Excel date/time formats, unknown cell types, non-finite floats, illegal XML 1.0 control characters, and out-of-range shared string indices.

## 2. Mandatory `.xlsx` hardening controls

1. **Archive limits:** cap member count, per-entry uncompressed size, *actual* total expanded bytes (do not trust central-directory headers alone), and compression ratio.
2. **Path safety:** normalize archive member names and reject absolute paths, drive letters, null bytes, backslashes, or `..` traversal segments.
3. **Encoding-aware XML/DTD safety:** detect BOM/encoding (UTF-8, UTF-16LE/BE, UTF-32LE/BE, ASCII, Latin-1) and reject `<!DOCTYPE` and `<!ENTITY` declarations on the decoded XML text prior to parsing. Reject unsupported declared encodings.
4. **Bounded worksheet allocations:** enforce maximum sheets, rows, columns, cell count, *and* dense bounding-matrix product (`(max_row + 1) * (max_col + 1) <= max_cells_per_sheet`) before allocating rows.
5. **XML escaping & Excel compatibility:** escape quotes in XML attributes (`&quot;`, `&apos;`), enforce 1..31 character sheet names without `\ / ? * : [ ]`, reject duplicate sheet names/cell refs, and set `xml:space="preserve"` for leading/trailing whitespace, tabs, newlines, or repeated spaces.
6. **Formula-injection neutralization:** prefix untrusted text values starting with `=`, `+`, `-`, `@`, `\t`, or `\r` with a leading apostrophe (`'`).

## 3. Reconciliation status taxonomy

Use **integer minor-unit arithmetic (paise/cents)** and classify every unique normalized primary key across all sources:

- `MATCHED`: net due (`base_tuition + sum(late_fee) - sum(waiver)`) equals `sum(amount_paid)` exactly (`balance_paise == 0`).
- `UNDERPAID`: `balance_paise > 0`.
- `OVERPAID`: `balance_paise < 0`.
- `MISSING_PAYMENT`: primary record exists with no valid payment statement.
- `ORPHANED_LEDGER`: ledger row exists with no valid primary/admission record.
- `INVALID_RECORD`: schema validation or parser limit check failed in any contributing source document.

Aggregate multiple distinct fee statements per student by `statement_id`, and flag duplicate forms, duplicate `statement_id`s, and duplicate ledger rows separately. When both payment sources are available and valid, report a nonzero statement-minus-ledger difference in exact paise on `Discrepancies`, even when the outstanding balance is zero.

## 4. Auditable multi-sheet export

Export four predictable sheets: `Summary`, `Reconciled`, `Discrepancies`, and `Validation_Errors`. Verify deterministic output hashes and confirm readback contains zero un-sanitized formula payloads.

## Reference implementation

The OOXML reader and writer use the Python 3.10+ standard library. The reconciliation pipeline also requires Pydantic v2.

See `docs/cap-document-intelligence-001.md` in the source repository for the hardened OOXML module and deterministic acceptance tests.

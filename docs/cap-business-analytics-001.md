# CAP-BUSINESS-ANALYTICS-001

Review **DuckDB** and the existing AI-Master-Skills catalog (286 entries in `SKILL_INDEX.json`), reuse existing skills wherever applicable, add only genuinely missing business-data analytics capabilities, and validate an isolated zero-cloud synthetic prototype comparing baseline vs enhanced workflows for correctness, execution time, and resource usage.

## 1. Catalog gap review

Out of 286 entries in `SKILL_INDEX.json`:

- **`duckdb`** appears only once, as a P1 knowledge pointer in `testgrid-product-sources` (`skills/testgrid-product-sources/README.md`).
- **Missing capabilities:** zero catalog entries cover tabular business-data cleaning/quarantine, exact minor-unit KPI SQL formulas, stratified transaction anomaly detection (`AMOUNT_SPIKE` via median/MAD, `EXCESSIVE_DISCOUNT`, `RAPID_REPEAT`), or formula-safe analytical report generation (`data cleaning`, `business-data`, `kpi`, `cohort`, `olap`, `z-score`, `iqr`, `mad` all have zero matches).
- **Reused existing entries (not duplicated):**
  - `document-extraction-validation` (`manual` skill) — whitespace/case identifier normalization and `Decimal` to exact integer minor-unit parsing.
  - `spreadsheet-reconciliation-hardened` (`manual` skill) — formula-injection neutralization (`=`, `+`, `-`, `@`, `\t`, `\r` prefixed with `'`).
  - `time-series-fault-diagnosis` (`manual` skill) — robust baselines, interpretable thresholds, and false-alarm/missed-detection discipline.
  - `engineering-benchmark-design` (`manual` skill) — paired alternating-order repeats, raw trial rows, and artifact hashes.
  - `testgrid-product-sources` (`reference` knowledge) — DuckDB/SQLite/Arrow provenance pointers.

## 2. DuckDB dependency & security review

| Property | Finding |
| --- | --- |
| License | **MIT License** (DuckDB Foundation) |
| Core Python dependencies | **Zero** external Python runtime dependencies (self-contained C++ wheel) |
| Local availability | **Not installed** in this environment (`python 3.13.17`, no `duckdb` CLI or package) |
| Security posture | In-process engine with host privileges; treats SQL and data files as trusted by design. Untrusted SQL or files require OS-level isolation. |
| Mandatory lockdown profile | `SET enable_external_access = false`, `SET autoinstall_known_extensions = false`, `SET autoload_known_extensions = false`, `SET memory_limit = '256MB'`, `SET lock_configuration = true` |
| Disposition | **Optional experimental adapter (uninstalled and runtime unverified).** Default prototype runs with zero new dependencies on Python stdlib `sqlite3` (`STRICT` tables + `PRAGMA trusted_schema = OFF`). |

## 3. Isolated prototype & new skill

- Prototype: `capabilities/cap-business-analytics-001/`
  - `fixtures.py` — deterministic synthetic transaction CSV generator (`transactions.csv`) and independently computed reference (`ground_truth.json`).
  - `engine.py` — naive `run_baseline`, hardened `run_enhanced` (with optional `backend="duckdb"` and `configure_hardened_duckdb`), and `score_result`.
  - `run_benchmark.py` — alternating paired benchmark runner emitting `manifest.json`, `comparisons.json`, `failures.jsonl`, and `report.md`.
- Reusable skill added (passive instructions only): [`skills/business-data-analytics/SKILL.md`](../skills/business-data-analytics/SKILL.md).
- Tests: [`tests/test_cap_business_analytics.py`](../tests/test_cap_business_analytics.py).

## 4. Verification evidence

### Unit & acceptance tests

```powershell
pytest tests/test_cap_business_analytics.py -v
```

Result: **12 passed, 1 warning in 2.74s** (7 original + 5 regression tests for the four acceptance blockers; warning is upstream `anyio` deprecation on pytest 9.2).

### Paired benchmark results (5 alternating repeats, `seed=20261222`, `sqlite-3.50.4-strict`)

Environment: Python `3.13.17`, `Windows-11-10.0.26300-SP0`, `network_used=false`, `cloud_services_used=false`, `synthetic_data_only=true`.

| Scale | Raw rows | Variant | Passed | KPI acc | Clean recall / prec | Anomaly P / R / F1 | Median time | Peak heap (KiB) | Hash stable |
| --- | ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 1x | 635 | `baseline` | 0/5 | 0.00% | 0.00% / 0.00% | 23.08% / 37.50% / 28.57% | 40.474 ms | 604.96 | True |
| 1x | 635 | `enhanced` | **5/5** | **100.00%** | **100.00% / 100.00%** | **100.00% / 100.00% / 100.00%** | 112.529 ms | 855.30 | **True** |
| 10x | 6,341 | `baseline` | 0/5 | 0.00% | 0.00% / 0.00% | 18.29% / 37.50% / 24.59% | 446.105 ms | 4,726.75 | True |
| 10x | 6,341 | `enhanced` | **5/5** | **100.00%** | **100.00% / 100.00%** | **100.00% / 100.00% / 100.00%** | 2,075.112 ms | 7,953.16 | **True** |

- Canonical report SHA-256 (1x): `46f9647f8fffed79fe319ea68b90daba7dedbfe377f78f7bf79fe292c65f5e18`
- Canonical report SHA-256 (10x): `ad9d06b318485953c3356d3b718e9f0626c2934c95a52c9eecc33392c7720cc6`
- Note on `baseline` `formula_sanitized=True`: the naive `GLOBAL_2STD` detector did not flag the `=SUM(1,1)` excessive-discount rows, so they were absent from baseline's `anomalies.csv`. Enhanced flags all three and sanitizes them to `'=SUM(1,1) manual override`.
- Overhead trade-off: `enhanced` takes ~3.9x–4.2x wall time and ~1.4x–1.7x peak traced heap vs `baseline` due to strict `Decimal`/ISO parsing, duplicate conflict detection, parameterized SQLite `STRICT` load/query, and multi-rule anomaly detection — scaling linearly from 1x to 10x.

## 5. Preserved controls & limitations

- Existing document skills, frozen benchmarks, dependency manifests, and security controls are outside the candidate diff.
- DuckDB remains optional, experimental, and uninstalled. Focused tests cover its availability probe and configuration contract using a recording connection. Runtime behavior remains unverified.
- The prototype covers synthetic USD ledgers within signed 64-bit aggregate limits.

## 6. Independent SQLite acceptance

- A synthetic ledger reconciled to 119 cents gross, 4 cents discount, 24 cents refunded, and 91 cents net. Average order value rounded to 58 cents and the refund rate to 3,333 basis points. Regional, UTC month, and category totals reconciled.
- Ten source rows reconciled to four accepted rows, one collapsed duplicate, and five quarantined rows. A missing-ID record did not suppress a legitimate identifier resembling the old placeholder. An amount one cent beyond the SQLite integer limit was quarantined and aggregate overflow returned a controlled rejection.
- A 12-row labeled dataset yielded three true positives, zero false positives, and zero misses. A repeat at 300 seconds was flagged and a repeat at 300.8 seconds was excluded.
- CSV and Markdown output neutralized formula-like notes and a transaction ID while preserving the canonical ID in the analysis result.

---
name: business-data-analytics
description: Clean tabular business-transaction datasets, compute exact minor-unit KPIs with local SQLite STRICT, detect stratified transaction anomalies, and export formula-safe analytical reports.
---

# Business Data Analytics

Use this skill for local, auditable tabular business-data workflows covering cleaning, KPI aggregation, transaction anomaly detection, and report generation. Reuse existing catalog skills for adjacent concerns rather than duplicating them:

- `document-extraction-validation` — identifier trimming/casing and `Decimal`-to-minor-unit parsing.
- `spreadsheet-reconciliation-hardened` — formula-injection neutralization on exported CSV/Markdown/XLSX text fields.
- `time-series-fault-diagnosis` — robust baseline design, threshold calibration, and false-alarm/missed-detection tracking.
- `engineering-benchmark-design` — paired baseline vs enhanced comparisons with alternating order and raw rows.
- `testgrid-product-sources` — local DuckDB/SQLite/Arrow provenance pointers.

## 1. Engine selection and DuckDB lockdown

| Backend | Dependencies | When to use |
| --- | --- | --- |
| `sqlite3` (`STRICT` tables + `PRAGMA trusted_schema = OFF`) | Python 3.10+ stdlib with SQLite 3.37+ | Default zero-dependency local analytics for small-to-medium CSV ledgers. |
| `duckdb` (optional, experimental, MIT) | Pre-installed `duckdb` wheel | Experimental adapter. Its runtime has not been verified. |

DuckDB runs in-process with host privileges and treats SQL/files as trusted by design. Never auto-install DuckDB or extensions. When embedding DuckDB for local analytics, apply this lockdown sequence before loading user-facing queries:

```sql
SET enable_external_access = false;
SET autoinstall_known_extensions = false;
SET autoload_known_extensions = false;
SET memory_limit = '256MB';
SET lock_configuration = true;
```

Always use parameterized queries (`?`) and explicit allowlists for dimensions and SQL identifiers.

## 2. Cleaning and quarantine rules

Normalize identifiers and dimensions (trim whitespace, uppercase canonical codes) before deduplicating or grouping. Never silently overwrite conflicting records or drop anomalies.

- **Exact duplicate:** identical normalized `txn_id` and canonical payload -> collapse to one record and report the collapsed count.
- **Conflicting duplicate:** identical normalized `txn_id` with differing amount, date, customer, or dimension -> **quarantine all rows for that `txn_id`** as `CONFLICTING_DUPLICATE_ID`.
- **Schema/domain failures:** quarantine missing primary keys, missing customer IDs, invalid ISO-8601 timestamps, unknown dimensions/statuses, unsupported currencies (do not mix currencies without an explicit FX rate table), non-positive quantities, non-finite amounts (`NaN`/`Inf`), precision beyond 2 decimal places, and discounts exceeding gross line value.

## 3. Exact minor-unit KPI definitions

Store and sum money as exact **integer minor units** (e.g., USD cents) — never IEEE 754 binary floats.

- `gross_revenue_cents`: `SUM(gross_cents)` for `status = 'COMPLETED'`.
- `discount_cents`: `SUM(discount_cents)` for `status = 'COMPLETED'`.
- `refunds_cents`: `SUM(-net_cents)` for `status = 'REFUND'`.
- `net_revenue_cents`: `SUM(net_cents)` across `COMPLETED` (positive) and `REFUND` (negative); `CANCELLED` orders contribute `0`.
- `aov_cents`: integer half-up rounded `completed_net_cents / completed_order_count`.
- `refund_rate_bps`: basis points (`refund_count * 10000 / (completed_count + refund_count)`).
- Break down `net_revenue_cents` consistently by `region`, `month`, and `category` with deterministic `ORDER BY`.

## 4. Stratified transaction anomaly detection

Avoid global mean/standard-deviation rules (`mean ± 2 * std`), which extreme spikes mask and skewed categories distort. Combine complementary interpretable detectors:

1. **Amount spike (`AMOUNT_SPIKE`):** compute median and MAD within each `category` stratum. Flag when Modified Z-score `0.6745 * (gross - median) / MAD >= threshold` (skip strata with fewer than 5 rows or `MAD == 0`).
2. **Excessive discount (`EXCESSIVE_DISCOUNT`):** flag completed orders where `discount_cents * 10000 // gross_cents > 5000` (50%).
3. **Rapid repeat (`RAPID_REPEAT`):** sort completed orders by `(txn_epoch_us, txn_id)` within `(customer_id, category, net_cents)` and flag subsequent charges within the duplicate window (e.g., 300 s).

Calibrate thresholds on held-out healthy and labeled fault blocks, and freeze thresholds before final evaluation.

## 5. Formula-safe analytical reports

Generate both machine-readable (`summary.json`) and human-readable (`report.md`) outputs plus `anomalies.csv`. Prefix untrusted text fields starting with `=`, `+`, `-`, `@`, `\t`, or `\r` with a leading apostrophe (`'`) before writing CSV or Markdown table cells. Record the backend version, raw/valid/collapsed/quarantined counts, KPI table, breakdown tables, anomaly summary, and explicit scope limitations.

## Reference implementation

See `docs/cap-business-analytics-001.md` and `capabilities/cap-business-analytics-001/` in the source repository for the synthetic fixture generator, baseline vs enhanced engines, paired benchmark runner, and deterministic acceptance tests.

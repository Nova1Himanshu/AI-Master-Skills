"""Baseline vs Enhanced local business-data analytics prototype.

- `run_baseline`: Naive float/string CSV script illustrating common analytics pitfalls
  (no normalization, no deduplication, includes invalid/cancelled rows, global z-score,
  raw un-sanitized CSV/Markdown output).
- `run_enhanced`: Hardened analytics pipeline reusing existing catalog practices:
  exact integer minor-unit (`Decimal` -> cents) parsing, identifier normalization,
  exact duplicate collapse + conflicting duplicate/invalid quarantine, parameterized
  local SQL aggregation (in-memory SQLite by default; optional reviewed DuckDB adapter
  with strict lockdown pragmas), category-stratified robust MAD anomaly detection,
  rapid-repeat & excessive-discount detection, and formula-injection-safe report export.
"""

from __future__ import annotations

import csv
import importlib.util
import json
import math
import sqlite3
import statistics
import time
import tracemalloc
from collections import defaultdict
from datetime import datetime, timezone
from decimal import Decimal, InvalidOperation
from pathlib import Path
from typing import Any

ALLOWED_REGIONS = frozenset({"NORTH", "SOUTH", "EAST", "WEST"})
ALLOWED_CHANNELS = frozenset({"ONLINE", "RETAIL", "PARTNER"})
ALLOWED_CATEGORIES = frozenset({"SOFTWARE", "HARDWARE", "SERVICES"})
ALLOWED_STATUSES = frozenset({"COMPLETED", "REFUND", "CANCELLED"})
SUPPORTED_CURRENCY = "USD"
FORMULA_PREFIXES = ("=", "+", "-", "@", "\t", "\r")
INT64_MIN = -(1 << 63)
INT64_MAX = (1 << 63) - 1
MAX_AMOUNT_DECIMAL = Decimal(INT64_MAX) / Decimal(100)
MAX_NUMERIC_INPUT_LEN = 64
EPOCH_UTC = datetime(1970, 1, 1, tzinfo=timezone.utc)
RAPID_REPEAT_WINDOW_SECONDS = 300
RAPID_REPEAT_WINDOW_US = RAPID_REPEAT_WINDOW_SECONDS * 1_000_000
EXCESSIVE_DISCOUNT_BPS = 5000  # > 50.00%
MODIFIED_Z_THRESHOLD = 4.5
MAD_SCALE = 0.6744897501960817


class AggregateOverflowError(ValueError):
    """Raised when an aggregate monetary total exceeds signed 64-bit integer bounds."""


def sanitize_cell(value: str) -> str:
    """Neutralize spreadsheet/CSV formula injection per spreadsheet-reconciliation-hardened."""
    if value and value[0] in FORMULA_PREFIXES:
        return "'" + value
    return value


def _fmt_usd(cents: int) -> str:
    sign = "-" if cents < 0 else ""
    abs_c = abs(cents)
    return f"{sign}${abs_c // 100:,}.{abs_c % 100:02d}"


def _parse_cents(raw: str) -> tuple[int | None, str | None]:
    """Parse finite currency string (<= 2 decimals, signed 64-bit cents) into exact integer cents.

    Returns `(cents, None)` on success or `(None, reason)` on controlled rejection.
    """
    text = (raw or "").strip()
    if not text:
        return None, "INVALID_AMOUNT"
    if len(text) > MAX_NUMERIC_INPUT_LEN:
        return None, "AMOUNT_OVERFLOW"
    lower = text.lower()
    if lower in ("nan", "+nan", "-nan", "inf", "+inf", "-inf", "infinity", "+infinity", "-infinity"):
        return None, "NON_FINITE_AMOUNT"
    try:
        dec = Decimal(text)
    except InvalidOperation:
        return None, "INVALID_AMOUNT"
    if not dec.is_finite():
        return None, "NON_FINITE_AMOUNT"
    # Reject more than 2 fractional digits before checking magnitude
    exponent = dec.as_tuple().exponent
    if isinstance(exponent, int) and exponent < -2:
        return None, "EXTRA_DECIMAL_PRECISION"
    if dec < 0:
        return None, "INVALID_AMOUNT"
    if dec > MAX_AMOUNT_DECIMAL:
        return None, "AMOUNT_OVERFLOW"
    try:
        cents = int((dec * 100).to_integral_exact())
    except (InvalidOperation, OverflowError, ValueError):
        return None, "AMOUNT_OVERFLOW"
    if not (0 <= cents <= INT64_MAX):
        return None, "AMOUNT_OVERFLOW"
    return cents, None


def _to_epoch_us(dt: datetime) -> int:
    """Convert timezone-aware UTC datetime to exact integer microseconds since Unix epoch."""
    diff = dt - EPOCH_UTC
    return (diff.days * 86_400 + diff.seconds) * 1_000_000 + diff.microseconds


def _format_iso_utc(dt: datetime) -> str:
    if dt.microsecond:
        return dt.isoformat().replace("+00:00", "Z")
    return dt.strftime("%Y-%m-%dT%H:%M:%SZ")


def _parse_iso_utc(raw: str) -> datetime | None:
    text = (raw or "").strip()
    if not text:
        return None
    try:
        if text.endswith("Z"):
            dt = datetime.fromisoformat(text[:-1] + "+00:00")
        else:
            dt = datetime.fromisoformat(text)
            if dt.tzinfo is None:
                dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(timezone.utc)
    except ValueError:
        return None


def probe_optional_duckdb() -> dict[str, Any]:
    """Check whether optional `duckdb` package is installed without importing or installing it."""
    spec = importlib.util.find_spec("duckdb")
    if spec is None:
        return {
            "available": False,
            "package": "duckdb",
            "license": "MIT",
            "runtime_deps": 0,
            "note": "Not installed in this environment; prototype uses stdlib sqlite3 backend.",
        }
    return {
        "available": True,
        "package": "duckdb",
        "license": "MIT",
        "runtime_deps": 0,
        "note": "Available; hardened connection profile disables external access and extensions.",
    }


def configure_hardened_duckdb(conn: Any, *, memory_limit: str = "256MB") -> None:
    """Apply mandatory local-only security configuration to a DuckDB connection.

    Safe to unit-test with a fake connection object even when `duckdb` is not installed.
    """
    conn.execute("SET enable_external_access = false")
    conn.execute("SET autoinstall_known_extensions = false")
    conn.execute("SET autoload_known_extensions = false")
    conn.execute(f"SET memory_limit = '{memory_limit}'")
    conn.execute("SET lock_configuration = true")


# ---------------------------------------------------------------------------
# Baseline (naive) workflow
# ---------------------------------------------------------------------------

def run_baseline(input_csv: Path, out_dir: Path) -> dict[str, Any]:
    """Naive local analytics script without hardening, deduplication, or robust stats."""
    out_dir.mkdir(parents=True, exist_ok=True)
    tracemalloc.start()
    t0 = time.perf_counter_ns()

    rows: list[dict[str, Any]] = []
    with input_csv.open("r", encoding="utf-8", newline="") as fh:
        for raw in csv.DictReader(fh):
            try:
                qty = int(raw["quantity"])
                price = float(raw["unit_price"])
                disc = float(raw["discount"])
                if math.isnan(price) or math.isnan(disc):
                    continue
                gross = qty * price
                net = gross - disc
            except (ValueError, KeyError):
                continue
            rows.append(
                {
                    "txn_id": raw["txn_id"],
                    "txn_ts": raw["txn_ts"],
                    "customer_id": raw["customer_id"],
                    "region": raw["region"],
                    "category": raw["category"],
                    "status": raw["status"],
                    "gross": gross,
                    "discount": disc,
                    "net": net,
                    "note": raw.get("note", ""),
                }
            )

    gross_total = sum(r["gross"] for r in rows)
    disc_total = sum(r["discount"] for r in rows)
    net_total = sum(r["net"] for r in rows)
    by_region: dict[str, float] = defaultdict(float)
    by_month: dict[str, float] = defaultdict(float)
    by_category: dict[str, float] = defaultdict(float)
    for r in rows:
        by_region[r["region"]] += r["net"]
        by_month[r["txn_ts"][:7]] += r["net"]
        by_category[r["category"]] += r["net"]

    nets = [r["net"] for r in rows]
    mean_v = statistics.mean(nets) if nets else 0.0
    std_v = statistics.stdev(nets) if len(nets) > 1 else 0.0
    anomalies = []
    for r in rows:
        if std_v > 0 and abs(r["net"] - mean_v) > 2.0 * std_v:
            anomalies.append(
                {
                    "txn_id": r["txn_id"],
                    "anomaly_type": "GLOBAL_2STD",
                    "net_cents": int(round(r["net"] * 100)),
                    "note": r["note"],  # intentionally un-sanitized
                }
            )

    completed_count = sum(1 for r in rows if r["status"] == "COMPLETED")
    refund_count = sum(1 for r in rows if r["status"] == "REFUND")
    cancelled_count = sum(1 for r in rows if r["status"] == "CANCELLED")
    unique_customers = len({r["customer_id"] for r in rows})
    aov_cents = int(round((net_total / completed_count) * 100)) if completed_count else 0

    # Write un-sanitized CSV and minimal report
    anomalies_csv = out_dir / "anomalies.csv"
    with anomalies_csv.open("w", encoding="utf-8", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=["txn_id", "anomaly_type", "net_cents", "note"])
        w.writeheader()
        w.writerows(anomalies)

    report_md = out_dir / "report.md"
    report_md.write_text(
        f"# Baseline Analytics Report\n\n"
        f"- Rows processed: {len(rows)}\n"
        f"- Net revenue: {net_total:.2f}\n"
        f"- Anomalies flagged: {len(anomalies)}\n",
        encoding="utf-8",
    )

    kpis = {
        "gross_revenue_cents": int(round(gross_total * 100)),
        "discount_cents": int(round(disc_total * 100)),
        "refunds_cents": 0,
        "net_revenue_cents": int(round(net_total * 100)),
        "completed_order_count": completed_count,
        "refund_count": refund_count,
        "cancelled_count": cancelled_count,
        "unique_customers": unique_customers,
        "aov_cents": aov_cents,
        "refund_rate_bps": 0,
        "net_revenue_by_region_cents": {k: int(round(v * 100)) for k, v in sorted(by_region.items())},
        "net_revenue_by_month_cents": {k: int(round(v * 100)) for k, v in sorted(by_month.items())},
        "net_revenue_by_category_cents": {k: int(round(v * 100)) for k, v in sorted(by_category.items())},
    }

    summary = {
        "variant": "baseline",
        "backend": "python-float-naive",
        "raw_row_count": len(rows),
        "valid_row_count": len(rows),
        "exact_duplicate_rows_collapsed": 0,
        "quarantined_txn_ids": {},
        "kpis": kpis,
        "anomalies": anomalies,
    }
    (out_dir / "summary.json").write_text(
        json.dumps(summary, indent=2, sort_keys=True) + "\n",
        encoding="utf-8",
    )

    elapsed_ms = (time.perf_counter_ns() - t0) / 1_000_000.0
    _, peak_bytes = tracemalloc.get_traced_memory()
    tracemalloc.stop()

    return {
        **summary,
        "timings_ms": {"total_ms": round(elapsed_ms, 3)},
        "peak_memory_bytes": peak_bytes,
    }


# ---------------------------------------------------------------------------
# Enhanced (hardened) workflow
# ---------------------------------------------------------------------------

def _validate_and_clean_rows(
    input_csv: Path,
) -> tuple[list[dict[str, Any]], dict[str, str], list[dict[str, Any]], int, int, int]:
    """Normalize, validate, collapse exact duplicates, and quarantine conflicts/defects.

    Returns:
        `(clean_rows, quarantined_txn_ids, quarantined_missing_id_rows,
          raw_row_count, exact_duplicates_collapsed, quarantined_row_count)`
    """
    by_id: dict[str, list[dict[str, Any]]] = defaultdict(list)
    quarantined: dict[str, str] = {}
    missing_id_rows: list[dict[str, Any]] = []
    quarantined_row_count = 0
    raw_row_count = 0

    with input_csv.open("r", encoding="utf-8", newline="") as fh:
        reader = csv.DictReader(fh)
        for raw in reader:
            raw_row_count += 1
            tid = (raw.get("txn_id") or "").strip().upper()
            if not tid:
                missing_id_rows.append({"row_number": raw_row_count, "reason": "MISSING_TXN_ID"})
                quarantined_row_count += 1
                continue

            ts_dt = _parse_iso_utc(raw.get("txn_ts") or "")
            if ts_dt is None:
                quarantined[tid] = "INVALID_DATE"
                quarantined_row_count += 1
                continue

            cust = (raw.get("customer_id") or "").strip().upper()
            if not cust:
                quarantined[tid] = "MISSING_CUSTOMER_ID"
                quarantined_row_count += 1
                continue

            region = (raw.get("region") or "").strip().upper()
            channel = (raw.get("channel") or "").strip().upper()
            category = (raw.get("category") or "").strip().upper()
            status = (raw.get("status") or "").strip().upper()
            currency = (raw.get("currency") or "").strip().upper()

            if region not in ALLOWED_REGIONS:
                quarantined[tid] = "INVALID_REGION"
                quarantined_row_count += 1
                continue
            if channel not in ALLOWED_CHANNELS:
                quarantined[tid] = "INVALID_CHANNEL"
                quarantined_row_count += 1
                continue
            if category not in ALLOWED_CATEGORIES:
                quarantined[tid] = "INVALID_CATEGORY"
                quarantined_row_count += 1
                continue
            if status not in ALLOWED_STATUSES:
                quarantined[tid] = "INVALID_STATUS"
                quarantined_row_count += 1
                continue
            if currency != SUPPORTED_CURRENCY:
                quarantined[tid] = "UNSUPPORTED_CURRENCY"
                quarantined_row_count += 1
                continue

            raw_qty = (raw.get("quantity") or "").strip()
            if not raw_qty or len(raw_qty) > MAX_NUMERIC_INPUT_LEN:
                quarantined[tid] = "INVALID_QUANTITY"
                quarantined_row_count += 1
                continue
            try:
                qty = int(raw_qty)
            except ValueError:
                quarantined[tid] = "INVALID_QUANTITY"
                quarantined_row_count += 1
                continue
            if qty <= 0 or qty > INT64_MAX:
                quarantined[tid] = "INVALID_QUANTITY"
                quarantined_row_count += 1
                continue

            unit_cents, unit_err = _parse_cents(raw.get("unit_price") or "")
            if unit_cents is None:
                quarantined[tid] = unit_err or "INVALID_AMOUNT"
                quarantined_row_count += 1
                continue

            disc_cents, disc_err = _parse_cents(raw.get("discount") or "")
            if disc_cents is None:
                quarantined[tid] = disc_err or "INVALID_AMOUNT"
                quarantined_row_count += 1
                continue

            gross_cents = unit_cents * qty
            if gross_cents > INT64_MAX:
                quarantined[tid] = "AMOUNT_OVERFLOW"
                quarantined_row_count += 1
                continue
            if disc_cents > gross_cents:
                quarantined[tid] = "DISCOUNT_EXCEEDS_GROSS"
                quarantined_row_count += 1
                continue

            net_cents = gross_cents - disc_cents
            signed_net_cents = net_cents if status == "COMPLETED" else (-net_cents if status == "REFUND" else 0)
            if not (INT64_MIN <= signed_net_cents <= INT64_MAX):
                quarantined[tid] = "AMOUNT_OVERFLOW"
                quarantined_row_count += 1
                continue
            ts_iso = _format_iso_utc(ts_dt)

            by_id[tid].append(
                {
                    "txn_id": tid,
                    "txn_ts": ts_iso,
                    "txn_epoch_us": _to_epoch_us(ts_dt),
                    "month": ts_iso[:7],
                    "customer_id": cust,
                    "region": region,
                    "channel": channel,
                    "category": category,
                    "status": status,
                    "currency": currency,
                    "quantity": qty,
                    "unit_price_cents": unit_cents,
                    "gross_cents": gross_cents,
                    "discount_cents": disc_cents,
                    "net_cents": signed_net_cents,
                    "note": (raw.get("note") or "").strip(),
                }
            )

    clean_rows: list[dict[str, Any]] = []
    exact_duplicates_collapsed = 0

    for tid in sorted(by_id):
        entries = by_id[tid]
        if tid in quarantined:
            # Exclude all remaining rows for a txn_id that already had an invalid row
            quarantined_row_count += len(entries)
            continue
        if len(entries) == 1:
            clean_rows.append(entries[0])
            continue
        # Compare canonical payload tuple
        signatures = {
            (
                e["txn_ts"],
                e["customer_id"],
                e["region"],
                e["channel"],
                e["category"],
                e["status"],
                e["currency"],
                e["quantity"],
                e["unit_price_cents"],
                e["discount_cents"],
            )
            for e in entries
        }
        if len(signatures) == 1:
            exact_duplicates_collapsed += len(entries) - 1
            clean_rows.append(entries[0])
        else:
            quarantined[tid] = "CONFLICTING_DUPLICATE_ID"
            quarantined_row_count += len(entries)

    return (
        clean_rows,
        dict(sorted(quarantined.items())),
        missing_id_rows,
        raw_row_count,
        exact_duplicates_collapsed,
        quarantined_row_count,
    )


def _check_int64(value: int, label: str) -> None:
    if not (INT64_MIN <= value <= INT64_MAX):
        raise AggregateOverflowError(
            f"Aggregate {label} ({value}) exceeds signed 64-bit integer limits [{INT64_MIN}, {INT64_MAX}]"
        )


def _validate_aggregate_bounds(clean_rows: list[dict[str, Any]]) -> None:
    """Pre-check all aggregate monetary sums using arbitrary-precision Python ints."""
    gross_sum = sum(r["gross_cents"] for r in clean_rows if r["status"] == "COMPLETED")
    disc_sum = sum(r["discount_cents"] for r in clean_rows if r["status"] == "COMPLETED")
    refund_sum = sum(-r["net_cents"] for r in clean_rows if r["status"] == "REFUND")
    net_sum = sum(r["net_cents"] for r in clean_rows if r["status"] in ("COMPLETED", "REFUND"))
    completed_net_sum = sum(r["net_cents"] for r in clean_rows if r["status"] == "COMPLETED")
    _check_int64(gross_sum, "gross_revenue_cents")
    _check_int64(disc_sum, "discount_cents")
    _check_int64(refund_sum, "refunds_cents")
    _check_int64(net_sum, "net_revenue_cents")
    _check_int64(completed_net_sum, "completed_net_cents")

    for dim in ("region", "month", "category"):
        buckets: dict[str, int] = defaultdict(int)
        for r in clean_rows:
            if r["status"] in ("COMPLETED", "REFUND"):
                buckets[r[dim]] += r["net_cents"]
        for key, total in buckets.items():
            _check_int64(total, f"net_revenue_by_{dim}_cents[{key}]")


def _compute_kpis_sql(clean_rows: list[dict[str, Any]], backend: str) -> tuple[dict[str, Any], str]:
    """Compute exact integer-cent KPIs via parameterized local SQL."""
    _validate_aggregate_bounds(clean_rows)
    params = [
        (
            r["txn_id"],
            r["txn_ts"],
            r["txn_epoch_us"],
            r["month"],
            r["customer_id"],
            r["region"],
            r["channel"],
            r["category"],
            r["status"],
            r["gross_cents"],
            r["discount_cents"],
            r["net_cents"],
        )
        for r in clean_rows
    ]

    if backend == "duckdb":
        import duckdb  # optional reviewed dependency

        conn = duckdb.connect(":memory:")
        configure_hardened_duckdb(conn)
        conn.execute(
            """
            CREATE TABLE txns (
                txn_id VARCHAR PRIMARY KEY,
                txn_ts VARCHAR NOT NULL,
                txn_epoch_us BIGINT NOT NULL,
                month VARCHAR NOT NULL,
                customer_id VARCHAR NOT NULL,
                region VARCHAR NOT NULL,
                channel VARCHAR NOT NULL,
                category VARCHAR NOT NULL,
                status VARCHAR NOT NULL,
                gross_cents BIGINT NOT NULL,
                discount_cents BIGINT NOT NULL,
                net_cents BIGINT NOT NULL
            )
            """
        )
        conn.executemany(
            "INSERT INTO txns VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            params,
        )
        used_backend = f"duckdb-{duckdb.__version__}-hardened"
    else:
        conn = sqlite3.connect(":memory:")
        conn.execute("PRAGMA trusted_schema = OFF")
        conn.execute(
            """
            CREATE TABLE txns (
                txn_id TEXT PRIMARY KEY,
                txn_ts TEXT NOT NULL,
                txn_epoch_us INTEGER NOT NULL,
                month TEXT NOT NULL,
                customer_id TEXT NOT NULL,
                region TEXT NOT NULL,
                channel TEXT NOT NULL,
                category TEXT NOT NULL,
                status TEXT NOT NULL,
                gross_cents INTEGER NOT NULL,
                discount_cents INTEGER NOT NULL,
                net_cents INTEGER NOT NULL
            ) STRICT
            """
        )
        conn.executemany(
            "INSERT INTO txns VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            params,
        )
        used_backend = f"sqlite-{sqlite3.sqlite_version}-strict"

    try:
        agg = conn.execute(
            """
            SELECT
                COALESCE(SUM(CASE WHEN status = 'COMPLETED' THEN gross_cents ELSE 0 END), 0),
                COALESCE(SUM(CASE WHEN status = 'COMPLETED' THEN discount_cents ELSE 0 END), 0),
                COALESCE(SUM(CASE WHEN status = 'REFUND' THEN -net_cents ELSE 0 END), 0),
                COALESCE(SUM(CASE WHEN status IN ('COMPLETED', 'REFUND') THEN net_cents ELSE 0 END), 0),
                COALESCE(SUM(CASE WHEN status = 'COMPLETED' THEN 1 ELSE 0 END), 0),
                COALESCE(SUM(CASE WHEN status = 'REFUND' THEN 1 ELSE 0 END), 0),
                COALESCE(SUM(CASE WHEN status = 'CANCELLED' THEN 1 ELSE 0 END), 0),
                COUNT(DISTINCT CASE WHEN status IN ('COMPLETED', 'REFUND') THEN customer_id END),
                COALESCE(SUM(CASE WHEN status = 'COMPLETED' THEN net_cents ELSE 0 END), 0)
            FROM txns
            """
        ).fetchone()
        (
            gross_revenue_cents,
            discount_cents,
            refunds_cents,
            net_revenue_cents,
            completed_count,
            refund_count,
            cancelled_count,
            unique_customers,
            completed_net_cents,
        ) = (int(x) for x in agg)

        aov_cents = (completed_net_cents + completed_count // 2) // completed_count if completed_count else 0
        total_active = completed_count + refund_count
        refund_rate_bps = (
            (refund_count * 10000 + total_active // 2) // total_active if total_active else 0
        )

        by_region = {
            row[0]: int(row[1])
            for row in conn.execute(
                """
                SELECT region, SUM(net_cents)
                FROM txns
                WHERE status IN ('COMPLETED', 'REFUND')
                GROUP BY region
                ORDER BY region
                """
            ).fetchall()
        }
        by_month = {
            row[0]: int(row[1])
            for row in conn.execute(
                """
                SELECT month, SUM(net_cents)
                FROM txns
                WHERE status IN ('COMPLETED', 'REFUND')
                GROUP BY month
                ORDER BY month
                """
            ).fetchall()
        }
        by_category = {
            row[0]: int(row[1])
            for row in conn.execute(
                """
                SELECT category, SUM(net_cents)
                FROM txns
                WHERE status IN ('COMPLETED', 'REFUND')
                GROUP BY category
                ORDER BY category
                """
            ).fetchall()
        }
    finally:
        conn.close()

    return (
        {
            "gross_revenue_cents": gross_revenue_cents,
            "discount_cents": discount_cents,
            "refunds_cents": refunds_cents,
            "net_revenue_cents": net_revenue_cents,
            "completed_order_count": completed_count,
            "refund_count": refund_count,
            "cancelled_count": cancelled_count,
            "unique_customers": unique_customers,
            "aov_cents": aov_cents,
            "refund_rate_bps": refund_rate_bps,
            "net_revenue_by_region_cents": by_region,
            "net_revenue_by_month_cents": by_month,
            "net_revenue_by_category_cents": by_category,
        },
        used_backend,
    )


def _detect_anomalies(clean_rows: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Robust stratified anomaly detection aligned with time-series-fault-diagnosis."""
    completed = [r for r in clean_rows if r["status"] == "COMPLETED"]
    anomalies: list[dict[str, Any]] = []
    flagged_ids: set[str] = set()

    # 1. Category-stratified Modified Z-score (median / MAD) for AMOUNT_SPIKE
    by_cat: dict[str, list[dict[str, Any]]] = defaultdict(list)
    for r in completed:
        by_cat[r["category"]].append(r)

    for cat, items in by_cat.items():
        if len(items) < 5:
            continue
        vals = [r["gross_cents"] for r in items]
        med = statistics.median(vals)
        abs_devs = [abs(v - med) for v in vals]
        mad = statistics.median(abs_devs)
        if mad == 0:
            continue
        for r in items:
            mod_z = MAD_SCALE * (r["gross_cents"] - med) / mad
            if mod_z >= MODIFIED_Z_THRESHOLD:
                anomalies.append(
                    {
                        "txn_id": r["txn_id"],
                        "anomaly_type": "AMOUNT_SPIKE",
                        "score": round(float(mod_z), 2),
                        "category": cat,
                        "net_cents": r["net_cents"],
                        "note": r["note"],
                    }
                )
                flagged_ids.add(r["txn_id"])

    # 2. Excessive discount ratio (> 50.00% of gross)
    for r in completed:
        if r["txn_id"] in flagged_ids or r["gross_cents"] <= 0:
            continue
        disc_bps = (r["discount_cents"] * 10000) // r["gross_cents"]
        if disc_bps > EXCESSIVE_DISCOUNT_BPS:
            anomalies.append(
                {
                    "txn_id": r["txn_id"],
                    "anomaly_type": "EXCESSIVE_DISCOUNT",
                    "score": round(disc_bps / 100.0, 2),
                    "category": r["category"],
                    "net_cents": r["net_cents"],
                    "note": r["note"],
                }
            )
            flagged_ids.add(r["txn_id"])

    # 3. Rapid repeat charges (same customer, category, net amount within window, exact microseconds)
    by_key: dict[tuple[str, str, int], list[dict[str, Any]]] = defaultdict(list)
    for r in completed:
        by_key[(r["customer_id"], r["category"], r["net_cents"])].append(r)

    for items in by_key.values():
        if len(items) < 2:
            continue
        ordered = sorted(items, key=lambda x: (x["txn_epoch_us"], x["txn_id"]))
        for prev, curr in zip(ordered, ordered[1:]):
            delta_us = curr["txn_epoch_us"] - prev["txn_epoch_us"]
            if 0 <= delta_us <= RAPID_REPEAT_WINDOW_US and curr["txn_id"] not in flagged_ids:
                anomalies.append(
                    {
                        "txn_id": curr["txn_id"],
                        "anomaly_type": "RAPID_REPEAT",
                        "score": round(delta_us / 1_000_000.0, 6),
                        "category": curr["category"],
                        "net_cents": curr["net_cents"],
                        "note": curr["note"],
                    }
                )
                flagged_ids.add(curr["txn_id"])

    anomalies.sort(key=lambda a: (a["txn_id"], a["anomaly_type"]))
    return anomalies


def _render_report_md(
    backend_label: str,
    raw_count: int,
    valid_count: int,
    dup_collapsed: int,
    quarantined: dict[str, str],
    missing_id_rows: list[dict[str, Any]],
    quarantined_row_count: int,
    kpis: dict[str, Any],
    anomalies: list[dict[str, Any]],
) -> str:
    defect_counts: dict[str, int] = defaultdict(int)
    for reason in quarantined.values():
        defect_counts[reason] += 1
    if missing_id_rows:
        defect_counts["MISSING_TXN_ID"] += len(missing_id_rows)

    anom_counts: dict[str, int] = defaultdict(int)
    for a in anomalies:
        anom_counts[a["anomaly_type"]] += 1

    lines = [
        "# Business-Data Analytics Report",
        "",
        f"- **Engine:** `{backend_label}`",
        f"- **Arithmetic:** Exact integer minor units (USD cents)",
        f"- **Raw rows:** {raw_count}",
        f"- **Valid rows analyzed:** {valid_count}",
        f"- **Exact duplicates collapsed:** {dup_collapsed}",
        f"- **Quarantined rows (total rejected):** {quarantined_row_count}",
        f"- **Quarantined genuine transaction IDs:** {len(quarantined)}",
        f"- **Quarantined missing-ID rows:** {len(missing_id_rows)}",
        "",
        "## Key Performance Indicators (KPIs)",
        "",
        "| Metric | Value |",
        "| --- | ---: |",
        f"| Gross Revenue (Completed) | {_fmt_usd(kpis['gross_revenue_cents'])} |",
        f"| Discounts (Completed) | {_fmt_usd(kpis['discount_cents'])} |",
        f"| Refunds | {_fmt_usd(kpis['refunds_cents'])} |",
        f"| Net Revenue | {_fmt_usd(kpis['net_revenue_cents'])} |",
        f"| Completed Orders | {kpis['completed_order_count']} |",
        f"| Refund Count | {kpis['refund_count']} |",
        f"| Cancelled Orders (excluded from revenue) | {kpis['cancelled_count']} |",
        f"| Unique Active Customers | {kpis['unique_customers']} |",
        f"| Average Order Value (AOV) | {_fmt_usd(kpis['aov_cents'])} |",
        f"| Refund Rate | {kpis['refund_rate_bps'] / 100.0:.2f}% |",
        "",
        "## Net Revenue by Region",
        "",
        "| Region | Net Revenue |",
        "| --- | ---: |",
    ]
    for region, cents in kpis["net_revenue_by_region_cents"].items():
        lines.append(f"| {region} | {_fmt_usd(cents)} |")

    lines.extend(["", "## Net Revenue by Category", "", "| Category | Net Revenue |", "| --- | ---: |"])
    for cat, cents in kpis["net_revenue_by_category_cents"].items():
        lines.append(f"| {cat} | {_fmt_usd(cents)} |")

    lines.extend(["", "## Net Revenue by Month", "", "| Month | Net Revenue |", "| --- | ---: |"])
    for month, cents in kpis["net_revenue_by_month_cents"].items():
        lines.append(f"| {month} | {_fmt_usd(cents)} |")

    lines.extend(["", "## Data Quality Quarantine Summary", ""])
    if defect_counts:
        lines.extend(["| Defect Reason | Count |", "| --- | ---: |"])
        for reason, cnt in sorted(defect_counts.items()):
            lines.append(f"| {reason} | {cnt} |")
    else:
        lines.append("No quarantined transaction IDs.")

    lines.extend(["", "## Anomaly Detection Summary", ""])
    lines.append(f"Total flagged anomalies: **{len(anomalies)}**")
    if anom_counts:
        lines.extend(["", "| Anomaly Type | Count |", "| --- | ---: |"])
        for atype, cnt in sorted(anom_counts.items()):
            lines.append(f"| {atype} | {cnt} |")
        lines.extend(["", "| Txn ID | Type | Category | Score | Net | Note |", "| --- | --- | --- | ---: | ---: | --- |"])
        for a in anomalies:
            lines.append(
                f"| {sanitize_cell(a['txn_id']).replace('|', '/')} | "
                f"{sanitize_cell(a['anomaly_type']).replace('|', '/')} | "
                f"{sanitize_cell(a['category']).replace('|', '/')} | "
                f"{a['score']} | {_fmt_usd(a['net_cents'])} | "
                f"{sanitize_cell(a['note']).replace('|', '/')} |"
            )

    lines.extend(
        [
            "",
            "## Limitations",
            "",
            "- Synthetic USD-only ledger; multi-currency FX conversion is out of scope.",
            "- Statistical thresholds (Modified Z-score >= 4.5, discount > 50%, rapid repeat <= 300s) are tuned for the benchmark scenario and should be re-calibrated on held-out production data.",
            "- Optional DuckDB backend runs only when explicitly installed and requested with lockdown settings enabled.",
            "",
        ]
    )
    return "\n".join(lines)


def _export_anomalies_csv(anomalies: list[dict[str, Any]], path: Path) -> None:
    """Export anomalies CSV with every user-controlled text field sanitized."""
    with path.open("w", encoding="utf-8", newline="") as fh:
        w = csv.DictWriter(
            fh,
            fieldnames=["txn_id", "anomaly_type", "score", "category", "net_cents", "note"],
        )
        w.writeheader()
        for a in anomalies:
            w.writerow(
                {
                    "txn_id": sanitize_cell(a["txn_id"]),
                    "anomaly_type": sanitize_cell(a["anomaly_type"]),
                    "score": a["score"],
                    "category": sanitize_cell(a["category"]),
                    "net_cents": a["net_cents"],
                    "note": sanitize_cell(a["note"]),
                }
            )


def run_enhanced(input_csv: Path, out_dir: Path, *, backend: str = "sqlite") -> dict[str, Any]:
    """Hardened local business-data analytics pipeline."""
    out_dir.mkdir(parents=True, exist_ok=True)
    tracemalloc.start()
    t0 = time.perf_counter_ns()

    (
        clean_rows,
        quarantined,
        missing_id_rows,
        raw_count,
        dup_collapsed,
        quarantined_row_count,
    ) = _validate_and_clean_rows(input_csv)

    anomalies_csv = out_dir / "anomalies.csv"
    report_md = out_dir / "report.md"

    try:
        kpis, backend_label = _compute_kpis_sql(clean_rows, backend=backend)
    except AggregateOverflowError as exc:
        _export_anomalies_csv([], anomalies_csv)
        error_msg = str(exc)
        report_md.write_text(
            "# Business-Data Analytics Report (Rejected)\n\n"
            "- **Status:** `REJECTED_AGGREGATE_OVERFLOW`\n"
            f"- **Reason:** {sanitize_cell(error_msg)}\n"
            f"- **Raw rows:** {raw_count}\n"
            f"- **Valid rows before aggregation:** {len(clean_rows)}\n"
            f"- **Exact duplicates collapsed:** {dup_collapsed}\n"
            f"- **Quarantined rows (total rejected):** {quarantined_row_count}\n",
            encoding="utf-8",
        )
        summary = {
            "variant": "enhanced",
            "status": "REJECTED_AGGREGATE_OVERFLOW",
            "error": error_msg,
            "backend": backend,
            "raw_row_count": raw_count,
            "valid_row_count": len(clean_rows),
            "exact_duplicate_rows_collapsed": dup_collapsed,
            "quarantined_row_count": quarantined_row_count,
            "quarantined_txn_ids": quarantined,
            "quarantined_missing_id_rows": missing_id_rows,
            "kpis": {},
            "anomalies": [],
        }
        (out_dir / "summary.json").write_text(
            json.dumps(summary, indent=2, sort_keys=True) + "\n",
            encoding="utf-8",
        )
        elapsed_ms = (time.perf_counter_ns() - t0) / 1_000_000.0
        _, peak_bytes = tracemalloc.get_traced_memory()
        tracemalloc.stop()
        return {
            **summary,
            "timings_ms": {"total_ms": round(elapsed_ms, 3)},
            "peak_memory_bytes": peak_bytes,
        }

    anomalies = _detect_anomalies(clean_rows)
    _export_anomalies_csv(anomalies, anomalies_csv)

    report_md.write_text(
        _render_report_md(
            backend_label=backend_label,
            raw_count=raw_count,
            valid_count=len(clean_rows),
            dup_collapsed=dup_collapsed,
            quarantined=quarantined,
            missing_id_rows=missing_id_rows,
            quarantined_row_count=quarantined_row_count,
            kpis=kpis,
            anomalies=anomalies,
        ),
        encoding="utf-8",
    )

    summary = {
        "variant": "enhanced",
        "status": "OK",
        "backend": backend_label,
        "raw_row_count": raw_count,
        "valid_row_count": len(clean_rows),
        "exact_duplicate_rows_collapsed": dup_collapsed,
        "quarantined_row_count": quarantined_row_count,
        "quarantined_txn_ids": quarantined,
        "quarantined_missing_id_rows": missing_id_rows,
        "kpis": kpis,
        "anomalies": anomalies,
    }
    (out_dir / "summary.json").write_text(
        json.dumps(summary, indent=2, sort_keys=True) + "\n",
        encoding="utf-8",
    )

    elapsed_ms = (time.perf_counter_ns() - t0) / 1_000_000.0
    _, peak_bytes = tracemalloc.get_traced_memory()
    tracemalloc.stop()

    return {
        **summary,
        "timings_ms": {"total_ms": round(elapsed_ms, 3)},
        "peak_memory_bytes": peak_bytes,
    }


def score_result(result: dict[str, Any], ground_truth: dict[str, Any], anomalies_csv: Path) -> dict[str, Any]:
    """Score pipeline output against independent ground truth."""
    exp_kpis = ground_truth["kpis"]
    got_kpis = result["kpis"]

    scalar_keys = [
        "gross_revenue_cents",
        "discount_cents",
        "refunds_cents",
        "net_revenue_cents",
        "completed_order_count",
        "refund_count",
        "cancelled_count",
        "unique_customers",
        "aov_cents",
        "refund_rate_bps",
    ]
    dict_keys = [
        "net_revenue_by_region_cents",
        "net_revenue_by_month_cents",
        "net_revenue_by_category_cents",
    ]
    total_checks = len(scalar_keys) + len(dict_keys)
    exact_matches = sum(1 for k in scalar_keys if got_kpis.get(k) == exp_kpis.get(k))
    exact_matches += sum(1 for k in dict_keys if got_kpis.get(k) == exp_kpis.get(k))
    kpi_accuracy = exact_matches / total_checks if total_checks else 0.0

    # Cleaning / quarantine exact match
    exp_q = ground_truth["quarantined_txn_ids"]
    got_q = result["quarantined_txn_ids"]
    q_tp = sum(1 for tid, reason in exp_q.items() if got_q.get(tid) == reason)
    cleaning_recall = q_tp / len(exp_q) if exp_q else 1.0
    cleaning_precision = q_tp / len(got_q) if got_q else (1.0 if not exp_q else 0.0)
    dup_exact = result["exact_duplicate_rows_collapsed"] == ground_truth["exact_duplicate_rows_collapsed"]
    exp_q_rows = ground_truth.get("quarantined_row_count")
    got_q_rows = result.get("quarantined_row_count")
    q_rows_exact = True if exp_q_rows is None else (got_q_rows == exp_q_rows)

    # Anomaly detection precision / recall / F1 (on txn_id)
    exp_anom_ids = set(ground_truth["expected_anomalies"].keys())
    got_anom_ids = {a["txn_id"].strip().upper() for a in result["anomalies"]}
    tp = len(exp_anom_ids & got_anom_ids)
    anom_precision = tp / len(got_anom_ids) if got_anom_ids else 0.0
    anom_recall = tp / len(exp_anom_ids) if exp_anom_ids else 0.0
    anom_f1 = (
        (2 * anom_precision * anom_recall) / (anom_precision + anom_recall)
        if (anom_precision + anom_recall)
        else 0.0
    )

    # Formula-injection check on exported anomalies.csv
    unsafe_cells = 0
    with anomalies_csv.open("r", encoding="utf-8", newline="") as fh:
        for row in csv.DictReader(fh):
            for val in row.values():
                if val and val[0] in FORMULA_PREFIXES:
                    unsafe_cells += 1
    formula_sanitized = unsafe_cells == 0

    passed = (
        result.get("status", "OK") == "OK"
        and kpi_accuracy == 1.0
        and cleaning_recall == 1.0
        and cleaning_precision == 1.0
        and dup_exact
        and q_rows_exact
        and anom_f1 == 1.0
        and formula_sanitized
    )
    return {
        "passed": passed,
        "kpi_accuracy": round(kpi_accuracy, 4),
        "kpi_exact_matches": exact_matches,
        "kpi_total_checks": total_checks,
        "cleaning_recall": round(cleaning_recall, 4),
        "cleaning_precision": round(cleaning_precision, 4),
        "duplicate_collapse_exact": dup_exact,
        "quarantined_row_count_exact": q_rows_exact,
        "anomaly_tp": tp,
        "anomaly_fp": len(got_anom_ids - exp_anom_ids),
        "anomaly_fn": len(exp_anom_ids - got_anom_ids),
        "anomaly_precision": round(anom_precision, 4),
        "anomaly_recall": round(anom_recall, 4),
        "anomaly_f1": round(anom_f1, 4),
        "formula_sanitized": formula_sanitized,
        "unsafe_cells": unsafe_cells,
    }

"""Deterministic synthetic business-data generator for CAP-BUSINESS-ANALYTICS-001.

Produces a realistic dirty transaction ledger (`transactions.csv`) plus an
independently computed reference specification (`ground_truth.json`) with exact
integer-cent KPIs, expected data-quality defect counts/IDs, and labeled anomalies.

Zero network calls, zero real PII, strictly deterministic for a given seed/scale.
"""

from __future__ import annotations

import csv
import json
import random
from collections import defaultdict
from datetime import datetime, timedelta, timezone
from decimal import Decimal
from pathlib import Path
from typing import Any

CSV_COLUMNS = [
    "txn_id",
    "txn_ts",
    "customer_id",
    "region",
    "channel",
    "category",
    "status",
    "currency",
    "quantity",
    "unit_price",
    "discount",
    "note",
]

REGIONS = ("NORTH", "SOUTH", "EAST", "WEST")
CHANNELS = ("ONLINE", "RETAIL", "PARTNER")
CATEGORY_PRICE_CENTS: dict[str, tuple[int, int]] = {
    "SOFTWARE": (8000, 22000),   # $80 - $220
    "HARDWARE": (15000, 40000),  # $150 - $400
    "SERVICES": (20000, 55000),  # $200 - $550
}


def _fmt_cents(cents: int) -> str:
    sign = "-" if cents < 0 else ""
    abs_cents = abs(cents)
    return f"{sign}{abs_cents // 100}.{abs_cents % 100:02d}"


def _mess_case_and_space(value: str, rng: random.Random) -> str:
    mode = rng.randrange(4)
    if mode == 0:
        return value
    if mode == 1:
        return f"  {value.lower()} "
    if mode == 2:
        return f" {value.title()}  "
    return f"{value} "


def generate_fixtures(out_dir: Path, *, seed: int = 20261222, scale: int = 1) -> dict[str, Any]:
    """Generate `transactions.csv` and independently computed `ground_truth.json`."""
    if scale < 1:
        raise ValueError("scale must be >= 1")
    out_dir.mkdir(parents=True, exist_ok=True)
    rng = random.Random(seed)

    base_clean_count = 600 * scale
    customer_pool = [f"CUST-{i:04d}" for i in range(1, 120 * scale + 1)]
    start_ts = datetime(2026, 1, 2, 8, 0, 0, tzinfo=timezone.utc)
    span_seconds = 175 * 24 * 3600  # Jan–Jun 2026

    rows: list[dict[str, str]] = []
    # Independent clean ledger used ONLY to compute expected ground truth
    clean_valid: list[dict[str, Any]] = []
    quarantined_expected: dict[str, str] = {}  # txn_id -> defect reason
    exact_duplicate_ids: set[str] = set()
    anomalies_expected: dict[str, str] = {}  # txn_id -> anomaly_type

    next_seq = 1

    def _new_id() -> str:
        nonlocal next_seq
        tid = f"TXN-{next_seq:06d}"
        next_seq += 1
        return tid

    # 1. Generate normal valid orders (completed, refunded, cancelled)
    for _ in range(base_clean_count):
        tid = _new_id()
        offset = rng.randint(0, span_seconds)
        ts = start_ts + timedelta(seconds=offset)
        ts_str = ts.strftime("%Y-%m-%dT%H:%M:%SZ")
        cust = rng.choice(customer_pool)
        region = rng.choice(REGIONS)
        channel = rng.choice(CHANNELS)
        category = rng.choice(tuple(CATEGORY_PRICE_CENTS))
        low, high = CATEGORY_PRICE_CENTS[category]
        unit_price_cents = rng.randint(low, high)
        qty = rng.randint(1, 3)
        gross_cents = unit_price_cents * qty
        # Normal discount 0%–20%
        discount_pct = rng.choice([0, 0, 5, 10, 15, 20])
        discount_cents = (gross_cents * discount_pct) // 100
        net_cents = gross_cents - discount_cents

        roll = rng.random()
        if roll < 0.80:
            status = "COMPLETED"
            signed_net_cents = net_cents
        elif roll < 0.90:
            status = "REFUND"
            signed_net_cents = -net_cents
        else:
            status = "CANCELLED"
            signed_net_cents = 0

        note = "Standard order"
        dirty = rng.random() < 0.18
        rows.append(
            {
                "txn_id": f" {tid.lower()} " if dirty else tid,
                "txn_ts": ts_str,
                "customer_id": f" {cust.lower()} " if dirty else cust,
                "region": _mess_case_and_space(region, rng) if dirty else region,
                "channel": _mess_case_and_space(channel, rng) if dirty else channel,
                "category": _mess_case_and_space(category, rng) if dirty else category,
                "status": _mess_case_and_space(status, rng) if dirty else status,
                "currency": " usd " if dirty else "USD",
                "quantity": str(qty),
                "unit_price": _fmt_cents(unit_price_cents),
                "discount": _fmt_cents(discount_cents),
                "note": note,
            }
        )
        clean_valid.append(
            {
                "txn_id": tid,
                "month": ts_str[:7],
                "customer_id": cust,
                "region": region,
                "channel": channel,
                "category": category,
                "status": status,
                "gross_cents": gross_cents,
                "discount_cents": discount_cents,
                "net_cents": signed_net_cents,
            }
        )

    # 2. Inject exact duplicates (same normalized txn_id and payload)
    exact_dup_count = 8 * scale
    for idx in range(exact_dup_count):
        orig = dict(rows[idx * 5])
        orig_tid = orig["txn_id"].strip().upper()
        exact_duplicate_ids.add(orig_tid)
        # Vary whitespace/case on the duplicate to test normalized deduplication
        orig["txn_id"] = f"  {orig_tid.lower()}"
        orig["region"] = f" {orig['region'].strip().lower()} "
        rows.append(orig)

    # 3. Inject conflicting duplicate txn_id rows (must be quarantined completely)
    conflict_count = 4 * scale
    for idx in range(conflict_count):
        tid = _new_id()
        ts = start_ts + timedelta(days=10 + idx)
        ts_str = ts.strftime("%Y-%m-%dT%H:%M:%SZ")
        cust = customer_pool[idx % len(customer_pool)]
        base_row = {
            "txn_id": tid,
            "txn_ts": ts_str,
            "customer_id": cust,
            "region": "NORTH",
            "channel": "ONLINE",
            "category": "SOFTWARE",
            "status": "COMPLETED",
            "currency": "USD",
            "quantity": "1",
            "unit_price": "100.00",
            "discount": "0.00",
            "note": "Conflict pair A",
        }
        conflict_row = dict(base_row)
        conflict_row["unit_price"] = "175.00"
        conflict_row["note"] = "Conflict pair B"
        rows.append(base_row)
        rows.append(conflict_row)
        quarantined_expected[tid] = "CONFLICTING_DUPLICATE_ID"

    # 4. Inject malformed / invalid records (must be quarantined)
    invalid_specs = [
        ("MISSING_CUSTOMER_ID", {"customer_id": "   ", "unit_price": "100.00"}),
        ("INVALID_DATE", {"txn_ts": "2026-13-45T00:00:00Z", "unit_price": "100.00"}),
        ("UNSUPPORTED_CURRENCY", {"currency": "EUR", "unit_price": "120.00"}),
        ("INVALID_QUANTITY", {"quantity": "-2", "unit_price": "95.00"}),
        ("NON_FINITE_AMOUNT", {"unit_price": "NaN"}),
        ("EXTRA_DECIMAL_PRECISION", {"unit_price": "19.999"}),
        ("DISCOUNT_EXCEEDS_GROSS", {"unit_price": "50.00", "discount": "75.00"}),
        ("INVALID_STATUS", {"status": "PENDING_UNKNOWN", "unit_price": "80.00"}),
    ]
    quarantined_row_count = conflict_count * 2  # both rows of each conflicting duplicate pair
    for rep in range(scale):
        for reason, overrides in invalid_specs:
            tid = _new_id()
            row = {
                "txn_id": tid,
                "txn_ts": "2026-03-15T12:00:00Z",
                "customer_id": customer_pool[rep % len(customer_pool)],
                "region": "EAST",
                "channel": "RETAIL",
                "category": "HARDWARE",
                "status": "COMPLETED",
                "currency": "USD",
                "quantity": "1",
                "unit_price": "100.00",
                "discount": "0.00",
                "note": f"Defect {reason}",
            }
            row.update(overrides)
            rows.append(row)
            quarantined_expected[tid] = reason
            quarantined_row_count += 1

    # 5. Inject valid formula-injection note payload (valid KPI row, must be sanitized on export)
    inj_tid = _new_id()
    rows.append(
        {
            "txn_id": inj_tid,
            "txn_ts": "2026-04-10T09:30:00Z",
            "customer_id": customer_pool[0],
            "region": "SOUTH",
            "channel": "ONLINE",
            "category": "SOFTWARE",
            "status": "COMPLETED",
            "currency": "USD",
            "quantity": "1",
            "unit_price": "120.00",
            "discount": "0.00",
            "note": "=CMD|' /C calc'!A0",
        }
    )
    clean_valid.append(
        {
            "txn_id": inj_tid,
            "month": "2026-04",
            "customer_id": customer_pool[0],
            "region": "SOUTH",
            "channel": "ONLINE",
            "category": "SOFTWARE",
            "status": "COMPLETED",
            "gross_cents": 12000,
            "discount_cents": 0,
            "net_cents": 12000,
        }
    )

    # 6. Inject ground-truth anomalies (all VALID transactions that belong in KPIs!)
    # 6a. High-value AMOUNT_SPIKE (8x–10x normal category max)
    for rep in range(3 * scale):
        tid = _new_id()
        cat = ("SOFTWARE", "HARDWARE", "SERVICES")[rep % 3]
        spike_unit = {"SOFTWARE": 250000, "HARDWARE": 420000, "SERVICES": 580000}[cat]
        ts = datetime(2026, 2 + (rep % 4), 10 + (rep % 15), 14, 0, 0, tzinfo=timezone.utc)
        ts_str = ts.strftime("%Y-%m-%dT%H:%M:%SZ")
        cust = customer_pool[(rep + 7) % len(customer_pool)]
        region = REGIONS[rep % len(REGIONS)]
        rows.append(
            {
                "txn_id": tid,
                "txn_ts": ts_str,
                "customer_id": cust,
                "region": region,
                "channel": "ONLINE",
                "category": cat,
                "status": "COMPLETED",
                "currency": "USD",
                "quantity": "1",
                "unit_price": _fmt_cents(spike_unit),
                "discount": "0.00",
                "note": "Large enterprise order",
            }
        )
        clean_valid.append(
            {
                "txn_id": tid,
                "month": ts_str[:7],
                "customer_id": cust,
                "region": region,
                "channel": "ONLINE",
                "category": cat,
                "status": "COMPLETED",
                "gross_cents": spike_unit,
                "discount_cents": 0,
                "net_cents": spike_unit,
            }
        )
        anomalies_expected[tid] = "AMOUNT_SPIKE"

    # 6b. EXCESSIVE_DISCOUNT (> 50% discount)
    for rep in range(3 * scale):
        tid = _new_id()
        gross = 30000
        disc = 25500  # 85% discount
        ts = datetime(2026, 3 + (rep % 3), 5 + (rep % 20), 11, 15, 0, tzinfo=timezone.utc)
        ts_str = ts.strftime("%Y-%m-%dT%H:%M:%SZ")
        cust = customer_pool[(rep + 19) % len(customer_pool)]
        region = REGIONS[(rep + 1) % len(REGIONS)]
        rows.append(
            {
                "txn_id": tid,
                "txn_ts": ts_str,
                "customer_id": cust,
                "region": region,
                "channel": "PARTNER",
                "category": "HARDWARE",
                "status": "COMPLETED",
                "currency": "USD",
                "quantity": "1",
                "unit_price": _fmt_cents(gross),
                "discount": _fmt_cents(disc),
                "note": "=SUM(1,1) manual override",  # secondary formula payload in anomaly export
            }
        )
        clean_valid.append(
            {
                "txn_id": tid,
                "month": ts_str[:7],
                "customer_id": cust,
                "region": region,
                "channel": "PARTNER",
                "category": "HARDWARE",
                "status": "COMPLETED",
                "gross_cents": gross,
                "discount_cents": disc,
                "net_cents": gross - disc,
            }
        )
        anomalies_expected[tid] = "EXCESSIVE_DISCOUNT"

    # 6c. RAPID_REPEAT (same customer, category, net amount within 60 seconds)
    for rep in range(2 * scale):
        base_ts = datetime(2026, 5, 1 + rep, 16, 0, 0, tzinfo=timezone.utc)
        cust = f"CUST-BURST-{rep:03d}"
        unit_cents = 14900
        tid1 = _new_id()
        tid2 = _new_id()
        for offset_s, tid in ((0, tid1), (45, tid2)):
            ts_str = (base_ts + timedelta(seconds=offset_s)).strftime("%Y-%m-%dT%H:%M:%SZ")
            rows.append(
                {
                    "txn_id": tid,
                    "txn_ts": ts_str,
                    "customer_id": cust,
                    "region": "WEST",
                    "channel": "ONLINE",
                    "category": "SOFTWARE",
                    "status": "COMPLETED",
                    "currency": "USD",
                    "quantity": "1",
                    "unit_price": _fmt_cents(unit_cents),
                    "discount": "0.00",
                    "note": "Recurring checkout",
                }
            )
            clean_valid.append(
                {
                    "txn_id": tid,
                    "month": ts_str[:7],
                    "customer_id": cust,
                    "region": "WEST",
                    "channel": "ONLINE",
                    "category": "SOFTWARE",
                    "status": "COMPLETED",
                    "gross_cents": unit_cents,
                    "discount_cents": 0,
                    "net_cents": unit_cents,
                }
            )
        # Only the second rapid repeat transaction is flagged as the repeat anomaly
        anomalies_expected[tid2] = "RAPID_REPEAT"

    # Shuffle deterministically so pipeline cannot rely on row ordering
    rng.shuffle(rows)

    csv_path = out_dir / "transactions.csv"
    with csv_path.open("w", encoding="utf-8", newline="") as fh:
        writer = csv.DictWriter(fh, fieldnames=CSV_COLUMNS)
        writer.writeheader()
        writer.writerows(rows)

    # Independently aggregate expected KPIs using exact integer cents (Decimal-free math here)
    gross_revenue_cents = sum(r["gross_cents"] for r in clean_valid if r["status"] == "COMPLETED")
    discount_cents = sum(r["discount_cents"] for r in clean_valid if r["status"] == "COMPLETED")
    refunds_cents = sum(-r["net_cents"] for r in clean_valid if r["status"] == "REFUND")
    net_revenue_cents = sum(r["net_cents"] for r in clean_valid if r["status"] in ("COMPLETED", "REFUND"))
    completed_count = sum(1 for r in clean_valid if r["status"] == "COMPLETED")
    refund_count = sum(1 for r in clean_valid if r["status"] == "REFUND")
    cancelled_count = sum(1 for r in clean_valid if r["status"] == "CANCELLED")
    unique_customers = len({r["customer_id"] for r in clean_valid if r["status"] in ("COMPLETED", "REFUND")})
    completed_net_cents = sum(r["net_cents"] for r in clean_valid if r["status"] == "COMPLETED")
    aov_cents = (completed_net_cents + completed_count // 2) // completed_count if completed_count else 0
    refund_rate_bps = (
        (refund_count * 10000 + (completed_count + refund_count) // 2) // (completed_count + refund_count)
        if (completed_count + refund_count)
        else 0
    )

    by_region: dict[str, int] = defaultdict(int)
    by_month: dict[str, int] = defaultdict(int)
    by_category: dict[str, int] = defaultdict(int)
    for r in clean_valid:
        if r["status"] in ("COMPLETED", "REFUND"):
            by_region[r["region"]] += r["net_cents"]
            by_month[r["month"]] += r["net_cents"]
            by_category[r["category"]] += r["net_cents"]

    ground_truth = {
        "schema_version": "1.0",
        "seed": seed,
        "scale": scale,
        "raw_row_count": len(rows),
        "valid_row_count": len(clean_valid),
        "exact_duplicate_rows_collapsed": exact_dup_count,
        "exact_duplicate_txn_ids": sorted(exact_duplicate_ids),
        "quarantined_row_count": quarantined_row_count,
        "quarantined_txn_ids": dict(sorted(quarantined_expected.items())),
        "kpis": {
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
            "net_revenue_by_region_cents": dict(sorted(by_region.items())),
            "net_revenue_by_month_cents": dict(sorted(by_month.items())),
            "net_revenue_by_category_cents": dict(sorted(by_category.items())),
        },
        "expected_anomalies": dict(sorted(anomalies_expected.items())),
    }

    (out_dir / "ground_truth.json").write_text(
        json.dumps(ground_truth, indent=2, sort_keys=True) + "\n",
        encoding="utf-8",
    )
    return ground_truth

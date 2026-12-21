"""Deterministic acceptance tests for CAP-BUSINESS-ANALYTICS-001."""

from __future__ import annotations

import csv
import json
import sys
from pathlib import Path

import pytest

_PROTO_DIR = Path(__file__).resolve().parent.parent / "capabilities" / "cap-business-analytics-001"
if str(_PROTO_DIR) not in sys.path:
    sys.path.insert(0, str(_PROTO_DIR))

from engine import (
    FORMULA_PREFIXES,
    configure_hardened_duckdb,
    probe_optional_duckdb,
    run_baseline,
    run_enhanced,
    sanitize_cell,
    score_result,
)
from fixtures import generate_fixtures
from run_benchmark import run_benchmark


class _RecordingConn:
    def __init__(self) -> None:
        self.commands: list[str] = []

    def execute(self, sql: str) -> None:
        self.commands.append(sql)


def test_fixtures_are_deterministic_and_independent(tmp_path: Path) -> None:
    d1 = tmp_path / "f1"
    d2 = tmp_path / "f2"
    gt1 = generate_fixtures(d1, seed=42, scale=1)
    gt2 = generate_fixtures(d2, seed=42, scale=1)

    assert gt1 == gt2
    assert (d1 / "transactions.csv").read_bytes() == (d2 / "transactions.csv").read_bytes()
    assert gt1["raw_row_count"] > gt1["valid_row_count"]
    assert len(gt1["quarantined_txn_ids"]) == 12  # 4 conflicting pairs + 8 malformed defects
    assert len(gt1["expected_anomalies"]) == 8  # 3 spikes + 3 discounts + 2 rapid repeats


def test_enhanced_matches_ground_truth_and_beats_baseline(tmp_path: Path) -> None:
    fixtures_dir = tmp_path / "fixtures"
    gt = generate_fixtures(fixtures_dir, seed=20261222, scale=1)
    csv_path = fixtures_dir / "transactions.csv"

    base_out = tmp_path / "baseline"
    enh_out = tmp_path / "enhanced"
    base_res = run_baseline(csv_path, base_out)
    enh_res = run_enhanced(csv_path, enh_out, backend="sqlite")

    base_score = score_result(base_res, gt, base_out / "anomalies.csv")
    enh_score = score_result(enh_res, gt, enh_out / "anomalies.csv")

    # Enhanced must achieve exact perfection across every gate
    assert enh_score["passed"] is True, enh_score
    assert enh_score["kpi_accuracy"] == 1.0
    assert enh_score["cleaning_recall"] == 1.0
    assert enh_score["cleaning_precision"] == 1.0
    assert enh_score["duplicate_collapse_exact"] is True
    assert enh_score["anomaly_precision"] == 1.0
    assert enh_score["anomaly_recall"] == 1.0
    assert enh_score["anomaly_f1"] == 1.0
    assert enh_score["formula_sanitized"] is True

    # Baseline must show real defects that enhanced resolves
    assert base_score["passed"] is False
    assert base_score["kpi_accuracy"] < enh_score["kpi_accuracy"]
    assert base_score["cleaning_recall"] == 0.0
    assert base_score["anomaly_f1"] < enh_score["anomaly_f1"]


def test_formula_injection_is_neutralized(tmp_path: Path) -> None:
    assert sanitize_cell("=CMD|' /C calc'!A0").startswith("'")
    assert sanitize_cell("+1+1").startswith("'")
    assert sanitize_cell("-2+3").startswith("'")
    assert sanitize_cell("@SUM(A1)").startswith("'")
    assert sanitize_cell("\tcmd").startswith("'")
    assert sanitize_cell("\rcmd").startswith("'")
    assert sanitize_cell("Normal note") == "Normal note"

    fixtures_dir = tmp_path / "fixtures"
    generate_fixtures(fixtures_dir, seed=20261222, scale=1)
    enh_out = tmp_path / "enhanced"
    run_enhanced(fixtures_dir / "transactions.csv", enh_out, backend="sqlite")

    with (enh_out / "anomalies.csv").open("r", encoding="utf-8", newline="") as fh:
        rows = list(csv.DictReader(fh))
    assert any("=SUM(1,1)" in r["note"] for r in rows)
    for row in rows:
        for val in row.values():
            if val:
                assert val[0] not in FORMULA_PREFIXES, f"Unsanitized cell: {val!r}"

    report_text = (enh_out / "report.md").read_text(encoding="utf-8")
    assert "'=SUM(1,1)" in report_text
    assert "| =SUM(1,1)" not in report_text


def test_enhanced_report_is_deterministic(tmp_path: Path) -> None:
    fixtures_dir = tmp_path / "fixtures"
    generate_fixtures(fixtures_dir, seed=99, scale=1)
    csv_path = fixtures_dir / "transactions.csv"

    r1 = tmp_path / "run1"
    r2 = tmp_path / "run2"
    run_enhanced(csv_path, r1, backend="sqlite")
    run_enhanced(csv_path, r2, backend="sqlite")

    for name in ("report.md", "summary.json", "anomalies.csv"):
        assert (r1 / name).read_bytes() == (r2 / name).read_bytes()


def test_duckdb_hardening_configuration_contract() -> None:
    conn = _RecordingConn()
    configure_hardened_duckdb(conn, memory_limit="128MB")
    assert conn.commands == [
        "SET enable_external_access = false",
        "SET autoinstall_known_extensions = false",
        "SET autoload_known_extensions = false",
        "SET memory_limit = '128MB'",
        "SET lock_configuration = true",
    ]


def test_duckdb_probe_does_not_auto_install() -> None:
    info = probe_optional_duckdb()
    assert info["package"] == "duckdb"
    assert info["license"] == "MIT"
    assert info["runtime_deps"] == 0
    assert isinstance(info["available"], bool)


def test_paired_benchmark_runner_produces_manifest(tmp_path: Path) -> None:
    out_dir = tmp_path / "bench"
    manifest = run_benchmark(out_dir, repeats=3, scale=1, seed=20261222, backend="sqlite")

    assert manifest["benchmark"] == "CAP-BUSINESS-ANALYTICS-001"
    assert manifest["repeats"] == 3
    assert manifest["summary"]["enhanced"]["passed"] == 3
    assert manifest["summary"]["enhanced"]["report_md_sha256_stable"] is True
    assert manifest["summary"]["enhanced"]["summary_json_sha256_stable"] is True
    assert manifest["summary"]["baseline"]["passed"] == 0
    assert manifest["environment"]["network_used"] is False
    assert manifest["environment"]["synthetic_data_only"] is True

    # Alternating repeat order check
    assert manifest["trials"][0]["order_in_repeat"] == ["baseline", "enhanced"]
    assert manifest["trials"][2]["order_in_repeat"] == ["enhanced", "baseline"]

    for fname in ("manifest.json", "comparisons.json", "failures.jsonl", "report.md"):
        assert (out_dir / fname).is_file()
    loaded = json.loads((out_dir / "manifest.json").read_text(encoding="utf-8"))
    assert loaded["canonical_report_sha256"] == manifest["canonical_report_sha256"]


# ---------------------------------------------------------------------------
# Acceptance blocker regression tests
# ---------------------------------------------------------------------------

def _write_csv(path: Path, rows: list[dict[str, str]]) -> None:
    fieldnames = [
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
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8", newline="") as fh:
        writer = csv.DictWriter(fh, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(rows)


def _base_row(**overrides: str) -> dict[str, str]:
    row = {
        "txn_id": "TXN-100",
        "txn_ts": "2026-05-01T16:00:00Z",
        "customer_id": "CUST-0001",
        "region": "NORTH",
        "channel": "ONLINE",
        "category": "SOFTWARE",
        "status": "COMPLETED",
        "currency": "USD",
        "quantity": "1",
        "unit_price": "100.00",
        "discount": "0.00",
        "note": "Normal",
    }
    row.update(overrides)
    return row


def test_row_level_integer_overflow_and_malformed_amounts_are_quarantined(tmp_path: Path) -> None:
    csv_path = tmp_path / "overflow_rows.csv"
    _write_csv(
        csv_path,
        [
            _base_row(txn_id="TXN-VALID", unit_price="125.00"),
            _base_row(txn_id="TXN-PRICE-OVERFLOW", unit_price="99999999999999999999.00"),
            _base_row(txn_id="TXN-GROSS-OVERFLOW", quantity="200", unit_price="50000000000000000.00"),
            _base_row(txn_id="TXN-HUGE-STR", unit_price="9" * 100),
            _base_row(txn_id="TXN-HUGE-QTY", quantity="9" * 100),
            _base_row(txn_id="TXN-QTY-OVERFLOW", quantity=str((1 << 63))),
            _base_row(txn_id="TXN-SCI-INF", unit_price="1e1000"),
            _base_row(txn_id="TXN-NEG-INF", unit_price="-Inf"),
        ],
    )
    res = run_enhanced(csv_path, tmp_path / "out", backend="sqlite")
    assert res["status"] == "OK"
    assert res["valid_row_count"] == 1
    assert res["quarantined_row_count"] == 7
    assert res["kpis"]["net_revenue_cents"] == 12500
    q = res["quarantined_txn_ids"]
    assert q["TXN-PRICE-OVERFLOW"] == "AMOUNT_OVERFLOW"
    assert q["TXN-GROSS-OVERFLOW"] == "AMOUNT_OVERFLOW"
    assert q["TXN-HUGE-STR"] == "AMOUNT_OVERFLOW"
    assert q["TXN-HUGE-QTY"] == "INVALID_QUANTITY"
    assert q["TXN-QTY-OVERFLOW"] == "INVALID_QUANTITY"
    assert q["TXN-SCI-INF"] == "AMOUNT_OVERFLOW"
    assert q["TXN-NEG-INF"] == "NON_FINITE_AMOUNT"


def test_aggregate_integer_overflow_returns_controlled_rejection(tmp_path: Path) -> None:
    csv_path = tmp_path / "agg_overflow.csv"
    _write_csv(
        csv_path,
        [
            _base_row(txn_id="TXN-A", unit_price="50000000000000000.00"),
            _base_row(txn_id="TXN-B", unit_price="50000000000000000.00"),
        ],
    )
    out_dir = tmp_path / "out"
    res = run_enhanced(csv_path, out_dir, backend="sqlite")
    assert res["status"] == "REJECTED_AGGREGATE_OVERFLOW"
    assert res["kpis"] == {}
    assert "signed 64-bit integer limits" in res["error"]
    report = (out_dir / "report.md").read_text(encoding="utf-8")
    assert "REJECTED_AGGREGATE_OVERFLOW" in report

    dummy_gt = {
        "kpis": {},
        "quarantined_txn_ids": {},
        "exact_duplicate_rows_collapsed": 0,
        "expected_anomalies": {},
    }
    scored = score_result(res, dummy_gt, out_dir / "anomalies.csv")
    assert scored["passed"] is False


def test_quarantine_accounting_exact_row_count_and_no_missing_id_collision(tmp_path: Path) -> None:
    csv_path = tmp_path / "quarantine.csv"
    _write_csv(
        csv_path,
        [
            # Row 1: blank txn_id -> stored separately, never collides with genuine IDs
            _base_row(txn_id="   ", unit_price="10.00"),
            # Row 2: genuine row whose ID looks like old synthetic missing-ID key
            _base_row(txn_id="MISSING_ID_ROW_1", unit_price="50.00"),
            # Rows 3-4: conflicting duplicate pair (2 rejected rows, 1 genuine txn_id)
            _base_row(txn_id="TXN-CONFLICT", unit_price="100.00"),
            _base_row(txn_id="TXN-CONFLICT", unit_price="200.00"),
            # Rows 5-6: two malformed rows sharing the same txn_id (2 rejected rows, 1 genuine txn_id)
            _base_row(txn_id="TXN-DUP-BAD", txn_ts="bad-date-1"),
            _base_row(txn_id="TXN-DUP-BAD", txn_ts="bad-date-2"),
            # Row 7: valid row
            _base_row(txn_id="TXN-GOOD", unit_price="75.00"),
        ],
    )
    out_dir = tmp_path / "out"
    res = run_enhanced(csv_path, out_dir, backend="sqlite")

    assert res["status"] == "OK"
    assert res["raw_row_count"] == 7
    assert res["valid_row_count"] == 2
    assert res["exact_duplicate_rows_collapsed"] == 0
    assert res["quarantined_row_count"] == 5
    assert (
        res["raw_row_count"]
        == res["valid_row_count"] + res["exact_duplicate_rows_collapsed"] + res["quarantined_row_count"]
    )
    assert res["quarantined_missing_id_rows"] == [{"row_number": 1, "reason": "MISSING_TXN_ID"}]
    assert res["quarantined_txn_ids"] == {
        "TXN-CONFLICT": "CONFLICTING_DUPLICATE_ID",
        "TXN-DUP-BAD": "INVALID_DATE",
    }
    # Genuine ID "MISSING_ID_ROW_1" is NOT quarantined and IS counted in revenue
    assert "MISSING_ID_ROW_1" not in res["quarantined_txn_ids"]
    assert res["kpis"]["net_revenue_cents"] == 12500

    report = (out_dir / "report.md").read_text(encoding="utf-8")
    assert "Quarantined rows (total rejected):** 5" in report
    assert "Quarantined missing-ID rows:** 1" in report


def test_subsecond_timestamp_window_boundaries(tmp_path: Path) -> None:
    csv_path = tmp_path / "subsecond.csv"
    _write_csv(
        csv_path,
        [
            # Pair A: exactly 299.9s apart -> MUST be flagged
            _base_row(txn_id="A-1", customer_id="C-A", txn_ts="2026-05-01T16:00:00.000000Z"),
            _base_row(txn_id="A-2", customer_id="C-A", txn_ts="2026-05-01T16:04:59.900000Z"),
            # Pair B: exactly 300.0s apart -> MUST be flagged
            _base_row(txn_id="B-1", customer_id="C-B", txn_ts="2026-05-01T16:00:00.500000Z"),
            _base_row(txn_id="B-2", customer_id="C-B", txn_ts="2026-05-01T16:05:00.500000Z"),
            # Pair C: exactly 300.8s apart (old int() truncation made 300 - 0 == 300!) -> MUST NOT be flagged
            _base_row(txn_id="C-1", customer_id="C-C", txn_ts="2026-05-01T16:00:00.000000Z"),
            _base_row(txn_id="C-2", customer_id="C-C", txn_ts="2026-05-01T16:05:00.800000Z"),
        ],
    )
    res = run_enhanced(csv_path, tmp_path / "out", backend="sqlite")
    repeats = {a["txn_id"]: a["score"] for a in res["anomalies"] if a["anomaly_type"] == "RAPID_REPEAT"}
    assert repeats == {"A-2": 299.9, "B-2": 300.0}
    assert "C-2" not in repeats


def test_formula_injection_sanitized_in_txn_id_without_mutating_accounting(tmp_path: Path) -> None:
    malicious_id = '=HYPERLINK("http://example.invalid","click")'
    malicious_note = "@SUM(1+1)"
    csv_path = tmp_path / "formula_txn_id.csv"
    _write_csv(
        csv_path,
        [
            _base_row(
                txn_id=malicious_id,
                unit_price="200.00",
                discount="180.00",  # 90% discount -> guaranteed anomaly row in CSV & report
                note=malicious_note,
            ),
        ],
    )
    out_dir = tmp_path / "out"
    res = run_enhanced(csv_path, out_dir, backend="sqlite")

    # Underlying accounting records remain un-sanitized (canonical uppercase ID)
    expected_id = malicious_id.upper()
    assert res["kpis"]["net_revenue_cents"] == 2000
    assert res["anomalies"][0]["txn_id"] == expected_id

    # Exported anomalies.csv neutralizes every user-controlled text field including txn_id
    with (out_dir / "anomalies.csv").open("r", encoding="utf-8", newline="") as fh:
        rows = list(csv.DictReader(fh))
    assert len(rows) == 1
    assert rows[0]["txn_id"] == "'" + expected_id
    assert rows[0]["note"] == "'" + malicious_note
    for val in rows[0].values():
        if val:
            assert val[0] not in FORMULA_PREFIXES, f"Unsanitized CSV cell: {val!r}"

    # Exported report.md also neutralizes txn_id and note
    report_text = (out_dir / "report.md").read_text(encoding="utf-8")
    assert "'=HYPERLINK" in report_text
    assert "| =HYPERLINK" not in report_text
    assert "'@SUM(1+1)" in report_text

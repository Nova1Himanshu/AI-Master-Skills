"""Paired benchmark runner for CAP-BUSINESS-ANALYTICS-001.

Follows `engineering-benchmark-design`:
- Deterministic synthetic dataset with independent ground truth
- Alternating paired repeat order to avoid ordering/thermal drift
- Raw per-trial timings (wall time), peak heap memory (`tracemalloc`), accuracy,
  precision/recall/F1, formula safety, and SHA-256 artifact stability
"""

from __future__ import annotations

import argparse
import hashlib
import json
import platform
import statistics
import sys
from pathlib import Path
from typing import Any

_HERE = Path(__file__).resolve().parent
if str(_HERE) not in sys.path:
    sys.path.insert(0, str(_HERE))

from engine import probe_optional_duckdb, run_baseline, run_enhanced, score_result
from fixtures import generate_fixtures


def _sha256_file(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def run_benchmark(
    out_dir: Path,
    *,
    repeats: int = 5,
    scale: int = 1,
    seed: int = 20261222,
    backend: str = "sqlite",
) -> dict[str, Any]:
    out_dir.mkdir(parents=True, exist_ok=True)
    fixtures_dir = out_dir / "fixtures"
    ground_truth = generate_fixtures(fixtures_dir, seed=seed, scale=scale)
    input_csv = fixtures_dir / "transactions.csv"

    runs_dir = out_dir / "runs"
    runs_dir.mkdir(parents=True, exist_ok=True)

    duckdb_probe = probe_optional_duckdb()
    trials: list[dict[str, Any]] = []
    failures: list[dict[str, Any]] = []

    for rep in range(1, repeats + 1):
        order = ("baseline", "enhanced") if rep % 2 == 1 else ("enhanced", "baseline")
        for variant in order:
            run_out = runs_dir / f"{variant}-rep{rep}"
            if variant == "baseline":
                result = run_baseline(input_csv, run_out)
            else:
                result = run_enhanced(input_csv, run_out, backend=backend)
            score = score_result(result, ground_truth, run_out / "anomalies.csv")
            trial = {
                "repeat": rep,
                "variant": variant,
                "order_in_repeat": list(order),
                "backend": result["backend"],
                "timings_ms": result["timings_ms"],
                "peak_memory_bytes": result["peak_memory_bytes"],
                "summary_json_sha256": _sha256_file(run_out / "summary.json"),
                "report_md_sha256": _sha256_file(run_out / "report.md"),
                "anomalies_csv_sha256": _sha256_file(run_out / "anomalies.csv"),
                "score": score,
            }
            trials.append(trial)
            if not score["passed"]:
                failures.append(
                    {
                        "repeat": rep,
                        "variant": variant,
                        **score,
                    }
                )

    def _summarize(variant: str) -> dict[str, Any]:
        subset = [t for t in trials if t["variant"] == variant]
        times = [t["timings_ms"]["total_ms"] for t in subset]
        mems = [t["peak_memory_bytes"] for t in subset]
        s0 = subset[0]["score"]
        return {
            "variant": variant,
            "backend": subset[0]["backend"],
            "trials": len(subset),
            "passed": sum(1 for t in subset if t["score"]["passed"]),
            "median_total_ms": round(statistics.median(times), 3),
            "min_total_ms": round(min(times), 3),
            "max_total_ms": round(max(times), 3),
            "median_peak_memory_bytes": int(statistics.median(mems)),
            "median_peak_memory_kib": round(statistics.median(mems) / 1024.0, 2),
            "kpi_accuracy": s0["kpi_accuracy"],
            "cleaning_recall": s0["cleaning_recall"],
            "cleaning_precision": s0["cleaning_precision"],
            "anomaly_precision": s0["anomaly_precision"],
            "anomaly_recall": s0["anomaly_recall"],
            "anomaly_f1": s0["anomaly_f1"],
            "formula_sanitized": s0["formula_sanitized"],
            "report_md_sha256_stable": len({t["report_md_sha256"] for t in subset}) == 1,
            "summary_json_sha256_stable": len({t["summary_json_sha256"] for t in subset}) == 1,
        }

    baseline_summary = _summarize("baseline")
    enhanced_summary = _summarize("enhanced")

    # Copy canonical enhanced report to top-level output dir
    canonical_report = out_dir / "report.md"
    canonical_report.write_bytes((runs_dir / "enhanced-rep1" / "report.md").read_bytes())

    comparisons = {
        "kpi_accuracy_delta": round(enhanced_summary["kpi_accuracy"] - baseline_summary["kpi_accuracy"], 4),
        "cleaning_recall_delta": round(
            enhanced_summary["cleaning_recall"] - baseline_summary["cleaning_recall"], 4
        ),
        "anomaly_f1_delta": round(enhanced_summary["anomaly_f1"] - baseline_summary["anomaly_f1"], 4),
        "median_total_ms_delta": round(
            enhanced_summary["median_total_ms"] - baseline_summary["median_total_ms"], 3
        ),
        "median_peak_memory_kib_delta": round(
            enhanced_summary["median_peak_memory_kib"] - baseline_summary["median_peak_memory_kib"], 2
        ),
    }

    manifest = {
        "benchmark": "CAP-BUSINESS-ANALYTICS-001",
        "environment": {
            "python": platform.python_version(),
            "platform": platform.platform(),
            "network_used": False,
            "cloud_services_used": False,
            "synthetic_data_only": True,
        },
        "seed": seed,
        "scale": scale,
        "raw_row_count": ground_truth["raw_row_count"],
        "valid_row_count": ground_truth["valid_row_count"],
        "repeats": repeats,
        "optional_adapters": {"duckdb": duckdb_probe},
        "summary": {
            "baseline": baseline_summary,
            "enhanced": enhanced_summary,
        },
        "comparisons": comparisons,
        "canonical_report_sha256": _sha256_file(canonical_report),
        "trials": trials,
    }

    (out_dir / "manifest.json").write_text(
        json.dumps(manifest, indent=2, sort_keys=True) + "\n",
        encoding="utf-8",
    )
    (out_dir / "comparisons.json").write_text(
        json.dumps(comparisons, indent=2, sort_keys=True) + "\n",
        encoding="utf-8",
    )
    with (out_dir / "failures.jsonl").open("w", encoding="utf-8") as fh:
        for row in failures:
            fh.write(json.dumps(row, sort_keys=True) + "\n")

    return manifest


def main() -> int:
    parser = argparse.ArgumentParser(description="Run CAP-BUSINESS-ANALYTICS-001 paired benchmark")
    parser.add_argument("--out", required=True, help="Output directory for isolated benchmark artifacts")
    parser.add_argument("--repeats", type=int, default=5, help="Number of paired repeats")
    parser.add_argument("--scale", type=int, default=1, help="Dataset scale multiplier")
    parser.add_argument("--backend", choices=("sqlite", "duckdb"), default="sqlite")
    args = parser.parse_args()

    manifest = run_benchmark(
        Path(args.out),
        repeats=max(1, args.repeats),
        scale=max(1, args.scale),
        backend=args.backend,
    )
    b = manifest["summary"]["baseline"]
    e = manifest["summary"]["enhanced"]
    print(f"CAP-BUSINESS-ANALYTICS-001 completed ({manifest['repeats']} repeats, scale={manifest['scale']})")
    print(
        f"  baseline: passed={b['passed']}/{b['trials']} "
        f"kpi_acc={b['kpi_accuracy']:.2%} clean_rec={b['cleaning_recall']:.2%} "
        f"anom_f1={b['anomaly_f1']:.2%} sanitized={b['formula_sanitized']} "
        f"median={b['median_total_ms']}ms peak={b['median_peak_memory_kib']}KiB"
    )
    print(
        f"  enhanced: passed={e['passed']}/{e['trials']} "
        f"kpi_acc={e['kpi_accuracy']:.2%} clean_rec={e['cleaning_recall']:.2%} "
        f"anom_f1={e['anomaly_f1']:.2%} sanitized={e['formula_sanitized']} "
        f"median={e['median_total_ms']}ms peak={e['median_peak_memory_kib']}KiB "
        f"stable_hash={e['report_md_sha256_stable']}"
    )
    return 0 if e["passed"] == e["trials"] else 1


if __name__ == "__main__":
    raise SystemExit(main())

"""CLI benchmark runner for CAP-DOCUMENT-INTELLIGENCE-001.

Generates deterministic synthetic fixtures, executes paired repeats (alternating
variant order to avoid ordering bias), records correctness, wall time, peak heap
memory, optional adapter skips, and SHA-256 artifact hashes.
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

# Ensure sibling modules import cleanly regardless of caller cwd
_HERE = Path(__file__).resolve().parent
if str(_HERE) not in sys.path:
    sys.path.insert(0, str(_HERE))

from fixtures import generate_fixtures
from pipeline import probe_optional_adapters, run_baseline, run_skill, score_result


def _sha256_file(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def run_benchmark(out_dir: Path, repeats: int = 3) -> dict[str, Any]:
    out_dir.mkdir(parents=True, exist_ok=True)
    fixtures_dir = out_dir / "fixtures"
    generate_fixtures(fixtures_dir)
    ground_truth = json.loads((fixtures_dir / "ground_truth.json").read_text(encoding="utf-8"))

    runs_dir = out_dir / "runs"
    runs_dir.mkdir(parents=True, exist_ok=True)

    adapters = probe_optional_adapters()
    trials: list[dict[str, Any]] = []
    failures: list[dict[str, Any]] = []

    for rep in range(1, repeats + 1):
        order = ("baseline", "skill") if rep % 2 == 1 else ("skill", "baseline")
        for variant in order:
            out_xlsx = runs_dir / f"{variant}-rep{rep}.xlsx"
            if variant == "baseline":
                result = run_baseline(fixtures_dir, out_xlsx)
            else:
                result = run_skill(fixtures_dir, out_xlsx)
            score = score_result(result, ground_truth, out_xlsx)
            trial = {
                "repeat": rep,
                "variant": variant,
                "order_in_repeat": list(order),
                "timings_ms": result["timings_ms"],
                "peak_memory_bytes": result["peak_memory_bytes"],
                "output_xlsx_bytes": result["output_xlsx_bytes"],
                "output_xlsx_sha256": _sha256_file(out_xlsx),
                "score": score,
            }
            trials.append(trial)
            if not score["passed"]:
                failures.append(
                    {
                        "repeat": rep,
                        "variant": variant,
                        "status_accuracy": score["status_accuracy"],
                        "balance_accuracy": score["balance_accuracy"],
                        "formula_sanitized": score["formula_sanitized"],
                        "unsafe_cells": score["unsafe_cells"],
                        "multi_sheet_ok": score["multi_sheet_ok"],
                    }
                )

    def _summarize(variant: str) -> dict[str, Any]:
        subset = [t for t in trials if t["variant"] == variant]
        times = [t["timings_ms"]["total_ms"] for t in subset]
        mems = [t["peak_memory_bytes"] for t in subset]
        passed_count = sum(1 for t in subset if t["score"]["passed"])
        return {
            "variant": variant,
            "trials": len(subset),
            "passed": passed_count,
            "median_total_ms": round(statistics.median(times), 3),
            "min_total_ms": round(min(times), 3),
            "max_total_ms": round(max(times), 3),
            "median_peak_memory_bytes": int(statistics.median(mems)),
            "median_peak_memory_kib": round(statistics.median(mems) / 1024.0, 2),
            "status_accuracy": subset[0]["score"]["status_accuracy"],
            "balance_accuracy": subset[0]["score"]["balance_accuracy"],
            "formula_sanitized": subset[0]["score"]["formula_sanitized"],
            "output_xlsx_bytes": subset[0]["output_xlsx_bytes"],
            "output_xlsx_sha256_stable": len({t["output_xlsx_sha256"] for t in subset}) == 1,
        }

    baseline_summary = _summarize("baseline")
    skill_summary = _summarize("skill")

    # Copy canonical final reconciled workbook
    canonical_xlsx = out_dir / "reconciled.xlsx"
    canonical_xlsx.write_bytes((runs_dir / "skill-rep1.xlsx").read_bytes())

    comparisons = {
        "status_accuracy_delta": round(
            skill_summary["status_accuracy"] - baseline_summary["status_accuracy"], 4
        ),
        "balance_accuracy_delta": round(
            skill_summary["balance_accuracy"] - baseline_summary["balance_accuracy"], 4
        ),
        "median_total_ms_delta": round(
            skill_summary["median_total_ms"] - baseline_summary["median_total_ms"], 3
        ),
        "median_peak_memory_kib_delta": round(
            skill_summary["median_peak_memory_kib"] - baseline_summary["median_peak_memory_kib"], 2
        ),
        "output_xlsx_bytes_delta": (
            skill_summary["output_xlsx_bytes"] - baseline_summary["output_xlsx_bytes"]
        ),
    }

    manifest = {
        "benchmark": "CAP-DOCUMENT-INTELLIGENCE-001",
        "environment": {
            "python": platform.python_version(),
            "platform": platform.platform(),
            "network_used": False,
            "cloud_services_used": False,
            "synthetic_data_only": True,
        },
        "repeats": repeats,
        "optional_adapters": adapters,
        "summary": {
            "baseline": baseline_summary,
            "skill": skill_summary,
        },
        "comparisons": comparisons,
        "canonical_xlsx_sha256": _sha256_file(canonical_xlsx),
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
    parser = argparse.ArgumentParser(description="Run CAP-DOCUMENT-INTELLIGENCE-001 prototype benchmark")
    parser.add_argument("--out", required=True, help="Output directory for isolated benchmark artifacts")
    parser.add_argument("--repeats", type=int, default=3, help="Number of paired repeats")
    args = parser.parse_args()

    manifest = run_benchmark(Path(args.out), repeats=max(1, args.repeats))
    b = manifest["summary"]["baseline"]
    s = manifest["summary"]["skill"]
    print(f"CAP-DOCUMENT-INTELLIGENCE-001 completed ({manifest['repeats']} repeats)")
    print(
        f"  baseline: passed={b['passed']}/{b['trials']} "
        f"status_acc={b['status_accuracy']:.2%} bal_acc={b['balance_accuracy']:.2%} "
        f"sanitized={b['formula_sanitized']} median={b['median_total_ms']}ms "
        f"peak={b['median_peak_memory_kib']}KiB"
    )
    print(
        f"  skill:    passed={s['passed']}/{s['trials']} "
        f"status_acc={s['status_accuracy']:.2%} bal_acc={s['balance_accuracy']:.2%} "
        f"sanitized={s['formula_sanitized']} median={s['median_total_ms']}ms "
        f"peak={s['median_peak_memory_kib']}KiB stable_hash={s['output_xlsx_sha256_stable']}"
    )
    return 0 if s["passed"] == s["trials"] else 1


if __name__ == "__main__":
    raise SystemExit(main())

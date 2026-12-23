"""End-to-end runner for CAP-PROFESSIONAL-DOCUMENTS-001.

Generates reusable DOCX/PPTX templates, the editable school ERP business
proposal (DOCX), the editable product pitch deck (PPTX), and a full JSON
verification report inside the chosen output directory (on D: by default).
"""

from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path

from data import build_proposal_data
from generate_docx import generate_proposal_docx
from generate_pptx import generate_pitch_pptx
from templates import create_docx_template, create_pptx_template
from verify import verify_cross_document_consistency


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate and verify CAP-PROFESSIONAL-DOCUMENTS-001 artifacts.")
    parser.add_argument(
        "--out",
        default="capability-runs/cap-professional-documents-001/outputs",
        help="Output directory for templates, DOCX, PPTX, and verification JSON.",
    )
    args = parser.parse_args()

    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)
    data = build_proposal_data()

    # 1. Generate reusable templates
    docx_tpl = create_docx_template(
        out_dir / "proposal-template.docx",
        header_label=f"{data['meta']['product_name']} — Business Proposal  |  {data['meta']['proposal_id']}",
        footer_label=data["meta"]["synthetic_notice"],
    )
    pptx_tpl = create_pptx_template(
        out_dir / "pitch-template.pptx",
        title=f"{data['meta']['product_name']} — Pitch Template",
    )

    # 2. Generate editable deliverables from those templates
    docx_out = generate_proposal_docx(out_dir / "school-erp-proposal.docx", data=data, template_path=docx_tpl)
    pptx_out = generate_pitch_pptx(out_dir / "school-erp-pitch.pptx", data=data, template_path=pptx_tpl)

    # 3. Independently verify structure, security, math, and layout heuristics
    report = verify_cross_document_consistency(docx_out, pptx_out)
    report["artifacts"] = {
        p.name: {"path": str(p.resolve()), "bytes": p.stat().st_size, "sha256": sha256_file(p)}
        for p in (docx_tpl, pptx_tpl, docx_out, pptx_out)
    }

    report_path = out_dir / "verification-report.json"
    report_path.write_text(json.dumps(report, indent=2), encoding="utf-8")

    print(f"DOCX proposal : {docx_out.resolve()} ({docx_out.stat().st_size:,} bytes)")
    print(f"PPTX pitch    : {pptx_out.resolve()} ({pptx_out.stat().st_size:,} bytes)")
    print(f"Report        : {report_path.resolve()}")
    print(f"Overall pass  : {report['overall_passed']}")
    if not report["overall_passed"]:
        print("DOCX errors:", report["docx"]["errors"])
        print("PPTX errors:", report["pptx"]["errors"])
    if report["pptx"]["warnings"]:
        print("PPTX warnings:", report["pptx"]["warnings"])
    return 0 if report["overall_passed"] else 1


if __name__ == "__main__":
    raise SystemExit(main())

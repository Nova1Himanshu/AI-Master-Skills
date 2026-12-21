"""Deterministic synthetic fixture generator for CAP-DOCUMENT-INTELLIGENCE-001.

All data is 100% synthetic (no real PII, no production data, no network calls).
Produces:
- admission_forms/*.md  (structured admission forms with normalization & security edge cases)
- fee_statements/*.pdf  (minimal valid PDF 1.4 statements readable by pypdf)
- ledger/admissions_ledger.xlsx (OOXML spreadsheet with discrepancies & edge cases)
- ground_truth.json     (expected extraction, validation, and reconciliation outcomes)
"""

from __future__ import annotations

import json
import shutil
from pathlib import Path
from typing import Any

from safe_ooxml import write_xlsx


def _pdf_escape(text: str) -> str:
    return text.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")


def write_minimal_pdf(output_path: Path, lines: list[str]) -> Path:
    """Create a deterministic single-page PDF 1.4 file with readable text lines."""
    content_ops = ["BT", "/F1 11 Tf", "50 760 Td", "15 TL"]
    for i, line in enumerate(lines):
        escaped = _pdf_escape(line)
        if i == 0:
            content_ops.append(f"({escaped}) Tj")
        else:
            content_ops.append(f"T* ({escaped}) Tj")
    content_ops.append("ET")
    stream_bytes = "\n".join(content_ops).encode("latin-1", errors="replace")

    objects = [
        b"1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
        b"2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
        (
            b"3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] "
            b"/Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>\nendobj\n"
        ),
        b"4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
        (
            f"5 0 obj\n<< /Length {len(stream_bytes)} >>\nstream\n".encode("ascii")
            + stream_bytes
            + b"\nendstream\nendobj\n"
        ),
    ]

    buf = bytearray(b"%PDF-1.4\n")
    offsets: list[int] = [0]
    for obj in objects:
        offsets.append(len(buf))
        buf.extend(obj)

    xref_pos = len(buf)
    buf.extend(f"xref\n0 {len(offsets)}\n".encode("ascii"))
    buf.extend(b"0000000000 65535 f \n")
    for off in offsets[1:]:
        buf.extend(f"{off:010d} 00000 n \n".encode("ascii"))

    buf.extend(
        (
            f"trailer\n<< /Size {len(offsets)} /Root 1 0 R >>\n"
            f"startxref\n{xref_pos}\n%%EOF\n"
        ).encode("ascii")
    )

    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_bytes(bytes(buf))
    return output_path


SYNTHETIC_ADMISSIONS: list[dict[str, Any]] = [
    {
        "file": "ADM-2026-001.md",
        "student_id": "ADM-2026-001",
        "full_name": "Aarav Teststudent",
        "program": "Computer Science",
        "email": "aarav.test@example.edu",
        "admission_date": "2026-07-01",
        "expected_tuition": "12000.00",
        "notes": "Standard synthetic admission",
    },
    {
        "file": "ADM-2026-002.md",
        "student_id": " adm-2026-002 ",
        "full_name": "  Maya  Sample  ",
        "program": "Data Science",
        "email": "MAYA.SAMPLE@EXAMPLE.EDU",
        "admission_date": "2026-07-02",
        "expected_tuition": "15000.00",
        "notes": "Case and whitespace normalization case",
    },
    {
        "file": "ADM-2026-003.md",
        "student_id": "ADM-2026-003",
        "full_name": "Liam Synthetic",
        "program": "Electrical Engineering",
        "email": "liam.syn@example.edu",
        "admission_date": "2026-07-03",
        "expected_tuition": "10000.00",
        "notes": "Overpayment reconciliation case",
    },
    {
        "file": "ADM-2026-004.md",
        "student_id": "ADM-2026-004",
        "full_name": "Noah Placeholder",
        "program": "Mechanical Engineering",
        "email": "noah.p@example.edu",
        "admission_date": "2026-07-04",
        "expected_tuition": "11500.00",
        "notes": "Missing fee statement case",
    },
    {
        "file": "ADM-2026-005.md",
        "student_id": "ADM-2026-005",
        "full_name": "Priya Mockdata",
        "program": "Computer Science",
        "email": "priya.mock@example.edu",
        "admission_date": "2026-07-05",
        "expected_tuition": "12000.00",
        "notes": "=CMD|' /C calc'!A0 formula injection test payload",
    },
    {
        "file": "ADM-2026-005-dup.md",
        "student_id": "ADM-2026-005",
        "full_name": "Priya Mockdata",
        "program": "Computer Science",
        "email": "priya.mock@example.edu",
        "admission_date": "2026-07-05",
        "expected_tuition": "12000.00",
        "notes": "Duplicate submission of ADM-2026-005",
    },
    {
        "file": "ADM-2026-006.md",
        "student_id": "ADM-2026-006",
        "full_name": "Elena Invalidemail",
        "program": "Physics",
        "email": "not-an-email",
        "admission_date": "2026-07-06",
        "expected_tuition": "9000.00",
        "notes": "Malformed email validation test",
    },
    {
        "file": "ADM-2026-007.md",
        "student_id": "ADM-2026-007",
        "full_name": "Rohan Waived",
        "program": "Mathematics",
        "email": "rohan.w@example.edu",
        "admission_date": "2026-07-07",
        "expected_tuition": "8000.00",
        "notes": "Scholarship waiver applied",
    },
]

SYNTHETIC_PDF_STATEMENTS: list[dict[str, Any]] = [
    {
        "file": "FEE-2026-001.pdf",
        "statement_id": "FEE-2026-001",
        "student_id": "ADM-2026-001",
        "tuition_billed": "12000.00",
        "late_fee": "0.00",
        "waiver": "0.00",
        "amount_paid": "12000.00",
        "currency": "USD",
        "payment_date": "2026-07-10",
    },
    {
        "file": "FEE-2026-002.pdf",
        "statement_id": "FEE-2026-002",
        "student_id": "ADM-2026-002",
        "tuition_billed": "15000.00",
        "late_fee": "250.00",
        "waiver": "0.00",
        "amount_paid": "10000.00",
        "currency": "USD",
        "payment_date": "2026-07-11",
    },
    {
        "file": "FEE-2026-003.pdf",
        "statement_id": "FEE-2026-003",
        "student_id": "ADM-2026-003",
        "tuition_billed": "10000.00",
        "late_fee": "0.00",
        "waiver": "0.00",
        "amount_paid": "10500.00",
        "currency": "USD",
        "payment_date": "2026-07-12",
    },
    {
        "file": "FEE-2026-005.pdf",
        "statement_id": "FEE-2026-005",
        "student_id": "ADM-2026-005",
        "tuition_billed": "12000.00",
        "late_fee": "0.00",
        "waiver": "0.00",
        "amount_paid": "12000.00",
        "currency": "USD",
        "payment_date": "2026-07-14",
    },
    {
        "file": "FEE-2026-006.pdf",
        "statement_id": "FEE-2026-006",
        "student_id": "ADM-2026-006",
        "tuition_billed": "9000.00",
        "late_fee": "0.00",
        "waiver": "0.00",
        "amount_paid": "INVALID_AMOUNT",
        "currency": "USD",
        "payment_date": "2026-07-15",
    },
    {
        "file": "FEE-2026-007.pdf",
        "statement_id": "FEE-2026-007",
        "student_id": "ADM-2026-007",
        "tuition_billed": "8000.00",
        "late_fee": "0.00",
        "waiver": "2000.00",
        "amount_paid": "6000.00",
        "currency": "USD",
        "payment_date": "2026-07-16",
    },
]

SYNTHETIC_LEDGER_ROWS: list[list[Any]] = [
    ["Student ID", "Student Name", "Expected Tuition", "Recorded Payment", "Ledger Status", "Notes"],
    ["ADM-2026-001", "Aarav Teststudent", 12000.00, 12000.00, "PAID", "Cleared"],
    ["ADM-2026-002", "Maya Sample", 15000.00, 10000.00, "PARTIAL", "Installment 1 received"],
    ["ADM-2026-003", "Liam Synthetic", 10000.00, 10500.00, "PAID", "Overpaid by 500"],
    ["ADM-2026-004", "Noah Placeholder", 11500.00, 0.00, "PENDING", "No statement received"],
    ["ADM-2026-005", "Priya Mockdata", 12000.00, 12000.00, "PAID", "Formula note test"],
    ["ADM-2026-005", "Priya Mockdata", 12000.00, 12000.00, "PAID", "Duplicate ledger row"],
    ["ADM-2026-006", "Elena Invalidemail", 9000.00, 9000.00, "PAID", "PDF amount invalid"],
    ["ADM-2026-007", "Rohan Waived", 8000.00, 6000.00, "PAID", "Waiver 2000"],
    ["ADM-2026-999", "Ghost Orphan", 7500.00, 7500.00, "PAID", "No admission form"],
]

GROUND_TRUTH: dict[str, Any] = {
    "expected_statuses": {
        "ADM-2026-001": "MATCHED",
        "ADM-2026-002": "UNDERPAID",
        "ADM-2026-003": "OVERPAID",
        "ADM-2026-004": "MISSING_PAYMENT",
        "ADM-2026-005": "MATCHED",
        "ADM-2026-006": "INVALID_RECORD",
        "ADM-2026-007": "MATCHED",
        "ADM-2026-999": "ORPHANED_LEDGER",
    },
    "expected_duplicates": {
        "admission_forms": ["ADM-2026-005"],
        "ledger_rows": ["ADM-2026-005"],
    },
    "expected_validation_error_ids": ["ADM-2026-006"],
    "expected_formula_payload_ids": ["ADM-2026-005"],
    "expected_balances": {
        "ADM-2026-001": 0.0,
        "ADM-2026-002": 5250.0,   # 15000 + 250 late fee - 10000 paid
        "ADM-2026-003": -500.0,   # 10000 - 10500 paid
        "ADM-2026-004": 11500.0,  # 11500 - 0 paid
        "ADM-2026-005": 0.0,
        "ADM-2026-007": 0.0,      # 8000 - 2000 waiver - 6000 paid
    },
}


def generate_fixtures(target_dir: str | Path) -> Path:
    """Write all synthetic fixtures and ground_truth.json into target_dir."""
    root = Path(target_dir)
    if root.exists():
        shutil.rmtree(root)
    forms_dir = root / "admission_forms"
    pdf_dir = root / "fee_statements"
    ledger_dir = root / "ledger"
    forms_dir.mkdir(parents=True, exist_ok=True)
    pdf_dir.mkdir(parents=True, exist_ok=True)
    ledger_dir.mkdir(parents=True, exist_ok=True)

    for adm in SYNTHETIC_ADMISSIONS:
        text = "\n".join(
            [
                f"# Synthetic Admission Form: {adm['student_id'].strip().upper()}",
                "",
                f"Student ID: {adm['student_id']}",
                f"Full Name: {adm['full_name']}",
                f"Program: {adm['program']}",
                f"Email: {adm['email']}",
                f"Admission Date: {adm['admission_date']}",
                f"Expected Tuition: {adm['expected_tuition']}",
                f"Notes: {adm['notes']}",
                "",
            ]
        )
        (forms_dir / adm["file"]).write_text(text, encoding="utf-8")

    for stmt in SYNTHETIC_PDF_STATEMENTS:
        lines = [
            "SYNTHETIC UNIVERSITY FEE STATEMENT",
            f"Statement ID: {stmt['statement_id']}",
            f"Student ID: {stmt['student_id']}",
            f"Currency: {stmt['currency']}",
            f"Tuition Billed: {stmt['tuition_billed']}",
            f"Late Fee: {stmt['late_fee']}",
            f"Waiver: {stmt['waiver']}",
            f"Amount Paid: {stmt['amount_paid']}",
            f"Payment Date: {stmt['payment_date']}",
        ]
        write_minimal_pdf(pdf_dir / stmt["file"], lines)

    write_xlsx(
        ledger_dir / "admissions_ledger.xlsx",
        {"Ledger": SYNTHETIC_LEDGER_ROWS},
        sanitize_strings=True,
    )

    (root / "ground_truth.json").write_text(
        json.dumps(GROUND_TRUTH, indent=2, sort_keys=True) + "\n",
        encoding="utf-8",
    )
    return root

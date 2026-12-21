"""Deterministic acceptance tests for CAP-DOCUMENT-INTELLIGENCE-001."""

from __future__ import annotations

import json
import sys
import zipfile
from pathlib import Path

import pytest

_CAP_DIR = Path(__file__).resolve().parents[1] / "capabilities" / "cap-document-intelligence-001"
if str(_CAP_DIR) not in sys.path:
    sys.path.insert(0, str(_CAP_DIR))

from fixtures import generate_fixtures
from pipeline import probe_optional_adapters, run_baseline, run_skill, score_result
from run_benchmark import run_benchmark
from safe_ooxml import OoxmlLimits, OoxmlSecurityError, read_xlsx, sanitize_formula_text, write_xlsx


def test_formula_injection_sanitization() -> None:
    assert sanitize_formula_text("=CMD|' /C calc'!A0").startswith("'")
    assert sanitize_formula_text("+SUM(A1:A2)").startswith("'")
    assert sanitize_formula_text("-1+1").startswith("'")
    assert sanitize_formula_text("@SUM(A1:A2)").startswith("'")
    assert sanitize_formula_text("Normal text") == "Normal text"


def test_ooxml_round_trip_and_sanitization(tmp_path: Path) -> None:
    out = tmp_path / "safe.xlsx"
    payload = {
        "Summary": [["Key", "Val"], ["Count", 3]],
        "Notes": [["Note"], ["=HYPERLINK(\"http://example.com\")"]],
    }
    write_xlsx(out, payload, sanitize_strings=True)
    loaded = read_xlsx(out)
    assert list(loaded.keys()) == ["Summary", "Notes"]
    assert loaded["Summary"][1] == ["Count", 3]
    assert loaded["Notes"][1][0].startswith("'=HYPERLINK")


def test_ooxml_rejects_path_traversal(tmp_path: Path) -> None:
    bad = tmp_path / "traversal.xlsx"
    with zipfile.ZipFile(bad, "w") as zf:
        zf.writestr("../evil.xml", "<x/>")
    with pytest.raises(OoxmlSecurityError, match="Path traversal"):
        read_xlsx(bad)


def test_ooxml_rejects_dtd_xxe(tmp_path: Path) -> None:
    bad = tmp_path / "xxe.xlsx"
    with zipfile.ZipFile(bad, "w") as zf:
        zf.writestr(
            "xl/workbook.xml",
            '<?xml version="1.0"?><!DOCTYPE foo [<!ENTITY xxe "boom">]><workbook/>',
        )
        zf.writestr("xl/_rels/workbook.xml.rels", '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"/>')
    with pytest.raises(OoxmlSecurityError, match="DTD/ENTITY"):
        read_xlsx(bad)


def test_ooxml_rejects_zip_bomb_limits(tmp_path: Path) -> None:
    out = tmp_path / "bomb.xlsx"
    # Create a tiny highly-compressible sheet
    rows = [["A" * 2000] for _ in range(50)]
    write_xlsx(out, {"Big": rows}, sanitize_strings=True)
    strict = OoxmlLimits(max_entry_uncompressed_bytes=4096)
    with pytest.raises(OoxmlSecurityError, match="uncompressed size"):
        read_xlsx(out, limits=strict)


def test_ooxml_rejects_excessive_columns(tmp_path: Path) -> None:
    out = tmp_path / "cols.xlsx"
    write_xlsx(out, {"Wide": [["x"] * 5]}, sanitize_strings=True)
    with pytest.raises(OoxmlSecurityError, match="Column index"):
        read_xlsx(out, limits=OoxmlLimits(max_cols_per_sheet=3))


def test_baseline_fails_negative_control_and_skill_passes_all(tmp_path: Path) -> None:
    fixtures_dir = generate_fixtures(tmp_path / "fixtures")
    gt = json.loads((fixtures_dir / "ground_truth.json").read_text(encoding="utf-8"))

    baseline_xlsx = tmp_path / "baseline.xlsx"
    skill_xlsx = tmp_path / "skill.xlsx"

    baseline_res = run_baseline(fixtures_dir, baseline_xlsx)
    baseline_score = score_result(baseline_res, gt, baseline_xlsx)
    assert baseline_score["passed"] is False
    assert baseline_score["formula_sanitized"] is False
    assert baseline_score["status_accuracy"] < 1.0
    assert baseline_score["multi_sheet_ok"] is False

    skill_res = run_skill(fixtures_dir, skill_xlsx)
    skill_score = score_result(skill_res, gt, skill_xlsx)
    assert skill_score["passed"] is True
    assert skill_score["status_accuracy"] == 1.0
    assert skill_score["balance_accuracy"] == 1.0
    assert skill_score["dup_forms_ok"] is True
    assert skill_score["dup_ledger_ok"] is True
    assert skill_score["validation_errors_ok"] is True
    assert skill_score["formula_sanitized"] is True
    assert skill_score["multi_sheet_ok"] is True


def test_benchmark_runner_determinism_and_optional_adapter_skips(tmp_path: Path) -> None:
    manifest = run_benchmark(tmp_path / "run", repeats=3)
    assert manifest["environment"]["network_used"] is False
    assert manifest["environment"]["cloud_services_used"] is False
    assert manifest["environment"]["synthetic_data_only"] is True
    assert manifest["summary"]["skill"]["passed"] == 3
    assert manifest["summary"]["skill"]["output_xlsx_sha256_stable"] is True
    assert manifest["summary"]["baseline"]["passed"] == 0

    adapters = probe_optional_adapters()
    assert adapters["exceljs"]["status"] == "skipped"
    assert adapters["markitdown"]["status"] in ("skipped", "available")
    assert adapters["docling"]["status"] in ("skipped", "available")


# ---------------------------------------------------------------------------
# Independent regression tests for acceptance blockers
# ---------------------------------------------------------------------------

def _build_minimal_xlsx_bytes(overrides: dict[str, bytes]) -> bytes:
    """Build a minimal OOXML .xlsx byte payload with custom XML overrides."""
    import io

    base: dict[str, bytes] = {
        "[Content_Types].xml": (
            '<?xml version="1.0" encoding="UTF-8"?>'
            '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
            '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
            '<Default Extension="xml" ContentType="application/xml"/>'
            '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'
            '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'
            "</Types>"
        ).encode("utf-8"),
        "_rels/.rels": (
            '<?xml version="1.0" encoding="UTF-8"?>'
            '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
            '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>'
            "</Relationships>"
        ).encode("utf-8"),
        "xl/workbook.xml": (
            '<?xml version="1.0" encoding="UTF-8"?>'
            '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" '
            'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'
            '<sheets><sheet name="Sheet1" sheetId="1" r:id="rId1"/></sheets>'
            "</workbook>"
        ).encode("utf-8"),
        "xl/_rels/workbook.xml.rels": (
            '<?xml version="1.0" encoding="UTF-8"?>'
            '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
            '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>'
            "</Relationships>"
        ).encode("utf-8"),
        "xl/worksheets/sheet1.xml": (
            '<?xml version="1.0" encoding="UTF-8"?>'
            '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
            "<sheetData/></worksheet>"
        ).encode("utf-8"),
    }
    base.update(overrides)
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for k, v in base.items():
            zf.writestr(k, v)
    return buf.getvalue()


def test_integer_paise_precision_and_sixteen_rupee_multi_statement_discrepancy(tmp_path: Path) -> None:
    """Detect exact INR 16 (1600 paise) shortfall across multiple PDF statements without overwrite."""
    from fixtures import write_minimal_pdf

    fix = tmp_path / "ind_fixtures"
    (fix / "admission_forms").mkdir(parents=True)
    (fix / "fee_statements").mkdir(parents=True)
    (fix / "ledger").mkdir(parents=True)

    (fix / "admission_forms" / "IND-001.md").write_text(
        "\n".join(
            [
                "Student ID: IND-001",
                "Full Name: Kavya Independent",
                "Program: Computer Science",
                "Email: kavya.ind@example.edu",
                "Admission Date: 2026-08-01",
                "Expected Tuition: 10000.00",
                "Notes: Two installments plus 16 rupee shortfall",
            ]
        ),
        encoding="utf-8",
    )
    # Two distinct statements for the same student: 6000.00 + 3984.00 = 9984.00 (16.00 short)
    write_minimal_pdf(
        fix / "fee_statements" / "STMT-IND-01.pdf",
        [
            "Statement ID: STMT-IND-01",
            "Student ID: IND-001",
            "Currency: INR",
            "Tuition Billed: 10000.00",
            "Late Fee: 0.00",
            "Waiver: 0.00",
            "Amount Paid: 6000.00",
            "Payment Date: 2026-08-05",
        ],
    )
    write_minimal_pdf(
        fix / "fee_statements" / "STMT-IND-02.pdf",
        [
            "Statement ID: STMT-IND-02",
            "Student ID: IND-001",
            "Currency: INR",
            "Tuition Billed: 0.00",
            "Late Fee: 0.00",
            "Waiver: 0.00",
            "Amount Paid: 3984.00",
            "Payment Date: 2026-08-12",
        ],
    )
    # Duplicate statement_id must be flagged rather than silently double-counted or overwritten
    write_minimal_pdf(
        fix / "fee_statements" / "STMT-IND-02-DUP.pdf",
        [
            "Statement ID: STMT-IND-02",
            "Student ID: IND-001",
            "Currency: INR",
            "Tuition Billed: 0.00",
            "Late Fee: 0.00",
            "Waiver: 0.00",
            "Amount Paid: 3984.00",
            "Payment Date: 2026-08-12",
        ],
    )
    write_xlsx(
        fix / "ledger" / "admissions_ledger.xlsx",
        {
            "Ledger": [
                ["Student ID", "Student Name", "Expected Tuition", "Recorded Payment", "Ledger Status", "Notes"],
                ["IND-001", "Kavya Independent", 10000.00, 9984.00, "PARTIAL", "Short by 16"],
            ]
        },
    )

    out_xlsx = tmp_path / "ind_reconciled.xlsx"
    res = run_skill(fix, out_xlsx)
    assert res["statuses"]["IND-001"] == "UNDERPAID"
    assert res["balances_paise"]["IND-001"] == 1600
    assert res["balances"]["IND-001"] == 16.0
    assert res["statement_count"] == 2
    assert res["duplicates"]["statements"] == ["STMT-IND-02"]

    wb = read_xlsx(out_xlsx)
    row = wb["Reconciled"][1]
    assert row[2] == "STMT-IND-01, STMT-IND-02"
    assert row[4] == 9984
    assert row[6] == 16


def test_to_paise_rejects_excess_precision_and_non_finite() -> None:
    from pipeline import to_paise

    assert to_paise("100.16") == 10016
    assert to_paise("0") == 0
    with pytest.raises(ValueError, match="2 decimal places"):
        to_paise("12.345")
    with pytest.raises(ValueError, match="non-finite"):
        to_paise("NaN")
    with pytest.raises(ValueError, match="negative"):
        to_paise("-1.00")


def test_ooxml_xml_escaping_whitespace_and_excel_sheet_name_rules(tmp_path: Path) -> None:
    out = tmp_path / "escaped.xlsx"
    sheet_name = "Q&A '26 \"OK\""
    special = '  Lead & <tag> "quote" \'apos\'\nLine2  '
    write_xlsx(out, {sheet_name: [["Text"], [special]]}, sanitize_strings=True)
    loaded = read_xlsx(out)
    assert sheet_name in loaded
    assert loaded[sheet_name][1][0] == special

    with pytest.raises(OoxmlSecurityError, match="control characters"):
        write_xlsx(tmp_path / "ctrl.xlsx", {"S1": [["bad\x07text"]]})
    with pytest.raises(OoxmlSecurityError, match="Non-finite"):
        write_xlsx(tmp_path / "nan.xlsx", {"S1": [[float("nan")]]})
    with pytest.raises(OoxmlSecurityError, match="1..31"):
        write_xlsx(tmp_path / "long.xlsx", {"A" * 32: [["x"]]})
    with pytest.raises(OoxmlSecurityError, match="forbidden"):
        write_xlsx(tmp_path / "badname.xlsx", {"Bad/Name": [["x"]]})


@pytest.mark.parametrize(
    "cell_xml,expected_msg",
    [
        ('<c r="A1"><f>1+1</f><v>2</v></c>', "Formula cell"),
        ('<c r="A1" t="e"><v>#DIV/0!</v></c>', "Unsupported cell type"),
        ('<c r="A1" t="d"><v>2026-01-01</v></c>', "Unsupported cell type"),
        ('<c r="A1" t="str"><v>cached</v></c>', "Unsupported cell type"),
        ('<c r="A1" t="unknown"><v>x</v></c>', "Unsupported cell type"),
        ('<c r="A1" t="s"><v>99</v></c>', "out of range"),
    ],
)
def test_ooxml_rejects_unsupported_cell_semantics(
    tmp_path: Path, cell_xml: str, expected_msg: str
) -> None:
    ws = (
        '<?xml version="1.0" encoding="UTF-8"?>'
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
        f"<sheetData><row r=\"1\">{cell_xml}</row></sheetData></worksheet>"
    ).encode("utf-8")
    p = tmp_path / "bad_cell.xlsx"
    p.write_bytes(_build_minimal_xlsx_bytes({"xl/worksheets/sheet1.xml": ws}))
    with pytest.raises(OoxmlSecurityError, match=expected_msg):
        read_xlsx(p)


def test_ooxml_rejects_unsupported_format_and_non_zip(tmp_path: Path) -> None:
    xls = tmp_path / "legacy.xls"
    xls.write_bytes(b"not an xlsx")
    with pytest.raises(OoxmlSecurityError, match="Unsupported spreadsheet format"):
        read_xlsx(xls)

    bad_zip = tmp_path / "corrupt.xlsx"
    bad_zip.write_bytes(b"plain text not zip")
    with pytest.raises(OoxmlSecurityError, match="Invalid .xlsx ZIP"):
        read_xlsx(bad_zip)


@pytest.mark.parametrize(
    "encoding,bom",
    [
        ("utf-8", b""),
        ("utf-16-le", b"\xff\xfe"),
        ("utf-16-be", b"\xfe\xff"),
        ("utf-32-le", b"\xff\xfe\x00\x00"),
        ("utf-32-be", b"\x00\x00\xfe\xff"),
    ],
)
def test_ooxml_rejects_dtd_across_encodings(tmp_path: Path, encoding: str, bom: bytes) -> None:
    xml_text = '<?xml version="1.0"?><!DOCTYPE foo [<!ENTITY xxe "boom">]><workbook/>'
    p = tmp_path / f"dtd_{encoding}.xlsx"
    p.write_bytes(_build_minimal_xlsx_bytes({"xl/workbook.xml": bom + xml_text.encode(encoding)}))
    with pytest.raises(OoxmlSecurityError, match="DTD/ENTITY"):
        read_xlsx(p)


def test_ooxml_rejects_sparse_bounding_matrix_exhaustion(tmp_path: Path) -> None:
    ws = (
        '<?xml version="1.0" encoding="UTF-8"?>'
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
        '<sheetData><row r="1"><c r="A1" t="n"><v>1</v></c></row>'
        '<row r="500"><c r="Z500" t="n"><v>2</v></c></row></sheetData></worksheet>'
    ).encode("utf-8")
    p = tmp_path / "sparse.xlsx"
    p.write_bytes(_build_minimal_xlsx_bytes({"xl/worksheets/sheet1.xml": ws}))
    with pytest.raises(OoxmlSecurityError, match="bounding matrix"):
        read_xlsx(p, limits=OoxmlLimits(max_cells_per_sheet=1000))


def test_pdf_security_limits_enforced(tmp_path: Path) -> None:
    from fixtures import write_minimal_pdf
    from pipeline import PdfLimits, PdfSecurityError, extract_pdf_text

    pdf = write_minimal_pdf(tmp_path / "sample.pdf", ["Hello synthetic PDF fee statement"])

    with pytest.raises(PdfSecurityError, match="file size"):
        extract_pdf_text(pdf, limits=PdfLimits(max_file_bytes=16))
    with pytest.raises(PdfSecurityError, match="page count"):
        extract_pdf_text(pdf, limits=PdfLimits(max_pages=0))
    with pytest.raises(PdfSecurityError, match="extracted text size"):
        extract_pdf_text(pdf, limits=PdfLimits(max_text_bytes=5))
    with pytest.raises(PdfSecurityError, match="parse time"):
        extract_pdf_text(pdf, limits=PdfLimits(max_parse_seconds=0.0))
    with pytest.raises(PdfSecurityError, match="memory delta"):
        extract_pdf_text(pdf, limits=PdfLimits(max_memory_bytes=1))


# ---------------------------------------------------------------------------
# Three independent acceptance probes
# ---------------------------------------------------------------------------

def test_acceptance_probe_101_vs_85_exact_1600_paise_not_matched(tmp_path: Path) -> None:
    """Independent probe: ₹101 due vs ₹85 paid must yield exactly 1,600 paise and never MATCHED."""
    from pipeline import reconcile_structured_records

    raw_forms = [
        (
            "PROBE-101.md",
            {
                "student_id": "PROBE-101",
                "full_name": "Riya Probe",
                "program": "Mathematics",
                "email": "riya.probe@example.edu",
                "admission_date": "2026-09-01",
                "expected_tuition": "101.00",
                "notes": "Independent 101 vs 85 test",
            },
        )
    ]
    raw_statements = [
        (
            "INV-101.md",
            {
                "statement_id": "INV-101",
                "student_id": "PROBE-101",
                "currency": "INR",
                "tuition_billed": "101.00",
                "late_fee": "0.00",
                "waiver": "0.00",
                "amount_paid": "85.00",
                "payment_date": "2026-09-02",
            },
        )
    ]
    raw_ledger = [["PROBE-101", "Riya Probe", 101.00, 85.00, "PARTIAL", "16 rupee gap"]]

    out_xlsx = tmp_path / "probe_101_85.xlsx"
    res = reconcile_structured_records(raw_forms, raw_statements, raw_ledger, out_xlsx)

    assert res["statuses"]["PROBE-101"] != "MATCHED"
    assert res["statuses"]["PROBE-101"] == "UNDERPAID"
    assert res["balances_paise"]["PROBE-101"] == 1600
    assert res["balances"]["PROBE-101"] == 16.0

    first = {**raw_statements[0][1], "amount_paid": "40.10"}
    second = {**first, "statement_id": "INV-102", "amount_paid": "60.90"}
    res = reconcile_structured_records(
        raw_forms, [("INV-101.md", first), ("INV-102.md", second)], raw_ledger, out_xlsx
    )
    assert res["balances_paise"]["PROBE-101"] == 0
    rows = read_xlsx(out_xlsx)["Discrepancies"]
    assert len(rows) == 2
    assert rows[1][:3] == ["PROBE-101", "LEDGER_PAYMENT_MISMATCH", 0]
    assert rows[1][4] == 1600


def test_acceptance_probe_rejects_ambiguous_records_and_date_formatted_cells(tmp_path: Path) -> None:
    """Independent probe: reject duplicate fields, mixed currency, conflicting ledger, waiver>due, and date-styled Excel cells."""
    from pipeline import _parse_kv_lines, reconcile_structured_records

    # 1. Duplicate field inside a single document
    with pytest.raises(ValueError, match="ambiguous duplicate field"):
        _parse_kv_lines("Student ID: A1\nAmount Paid: 100.00\nAmount Paid: 200.00\n", strict_unique_keys=True)

    # 2. Mixed currency, conflicting duplicate ledger row, and waiver > gross due
    raw_forms = [
        ("MIX-1.md", {"student_id": "MIX-1", "full_name": "Mix Cur", "program": "CS", "email": "m@example.edu", "admission_date": "2026-09-01", "expected_tuition": "100.00"}),
        ("LED-1.md", {"student_id": "LED-1", "full_name": "Conf Led", "program": "CS", "email": "l@example.edu", "admission_date": "2026-09-01", "expected_tuition": "100.00"}),
        ("WAV-1.md", {"student_id": "WAV-1", "full_name": "Big Wav", "program": "CS", "email": "w@example.edu", "admission_date": "2026-09-01", "expected_tuition": "100.00"}),
    ]
    raw_statements = [
        ("S1.md", {"statement_id": "S1", "student_id": "MIX-1", "currency": "INR", "tuition_billed": "100.00", "late_fee": "0.00", "waiver": "0.00", "amount_paid": "50.00", "payment_date": "2026-09-02"}),
        ("S2.md", {"statement_id": "S2", "student_id": "MIX-1", "currency": "USD", "tuition_billed": "0.00", "late_fee": "0.00", "waiver": "0.00", "amount_paid": "50.00", "payment_date": "2026-09-03"}),
        ("S3.md", {"statement_id": "S3", "student_id": "LED-1", "currency": "INR", "tuition_billed": "100.00", "late_fee": "0.00", "waiver": "0.00", "amount_paid": "100.00", "payment_date": "2026-09-02"}),
        ("S4.md", {"statement_id": "S4", "student_id": "WAV-1", "currency": "INR", "tuition_billed": "100.00", "late_fee": "0.00", "waiver": "150.00", "amount_paid": "0.00", "payment_date": "2026-09-02"}),
    ]
    raw_ledger = [
        ["LED-1", "Conf Led", 100.00, 100.00, "PAID", "row 1"],
        ["LED-1", "Conf Led", 100.00, 85.00, "PARTIAL", "conflicting row 2"],
    ]
    res = reconcile_structured_records(raw_forms, raw_statements, raw_ledger, tmp_path / "ambig.xlsx")
    assert res["statuses"]["MIX-1"] == "INVALID_RECORD"
    assert res["statuses"]["LED-1"] == "INVALID_RECORD"
    assert res["statuses"]["WAV-1"] == "INVALID_RECORD"

    # 3. Date-formatted numeric cell via xl/styles.xml (built-in numFmtId=14 & custom yyyy-mm-dd)
    styles = (
        '<?xml version="1.0" encoding="UTF-8"?>'
        '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
        '<numFmts count="1"><numFmt numFmtId="164" formatCode="yyyy-mm-dd"/></numFmts>'
        '<cellXfs count="3">'
        '<xf numFmtId="0"/>'
        '<xf numFmtId="14"/>'
        '<xf numFmtId="164"/>'
        "</cellXfs></styleSheet>"
    ).encode("utf-8")
    for style_idx in (1, 2):
        ws = (
            '<?xml version="1.0" encoding="UTF-8"?>'
            '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
            f'<sheetData><row r="1"><c r="A1" s="{style_idx}"><v>46023</v></c></row></sheetData>'
            "</worksheet>"
        ).encode("utf-8")
        p = tmp_path / f"date_style_{style_idx}.xlsx"
        p.write_bytes(_build_minimal_xlsx_bytes({"xl/styles.xml": styles, "xl/worksheets/sheet1.xml": ws}))
        with pytest.raises(OoxmlSecurityError, match="date-formatted cell"):
            read_xlsx(p)


def test_acceptance_probe_pdf_extraction_explicitly_excluded_and_separated() -> None:
    """Independent probe: PDF extraction is explicitly marked experimental and excluded."""
    adapters = probe_optional_adapters()
    assert adapters["pypdf_experimental"]["status"] == "experimental_excluded"
    assert "Windows" in adapters["pypdf_experimental"]["reason"]
    assert "excluded" in adapters["pypdf_experimental"]["reason"]

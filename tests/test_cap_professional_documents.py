"""Focused acceptance tests for CAP-PROFESSIONAL-DOCUMENTS-001.

Verifies:
1. Canonical integer-cent data integrity and independent totals.
2. Reusable template workflow (custom synthetic school/data reuse).
3. Editable DOCX proposal structure, styling, charts, and numerical accuracy.
4. Editable PPTX pitch structure, native charts, embedded xlsx, notes, and layout.
5. Security negative tests: external links, VBA macros, unexpected embeddings,
   ZIP path traversal, UTF-8/UTF-16 DTD/ENTITY injection, and tampered totals.
"""

from __future__ import annotations

import copy
import sys
import zipfile
from io import BytesIO
from pathlib import Path

import pytest
from docx import Document
from pptx import Presentation

ROOT = Path(__file__).resolve().parents[1]
CAP_DIR = ROOT / "capabilities" / "cap-professional-documents-001"
if str(CAP_DIR) not in sys.path:
    sys.path.insert(0, str(CAP_DIR))

from data import build_proposal_data, cents_to_exact_dollars, cents_to_usd  # noqa: E402
from generate_docx import generate_proposal_docx  # noqa: E402
from generate_pptx import generate_pitch_pptx  # noqa: E402
from templates import create_docx_template, create_pptx_template  # noqa: E402
from verify import verify_cross_document_consistency, verify_docx, verify_pptx  # noqa: E402


def _rewrite_zip(src: Path, dst: Path, *, add: dict[str, bytes] | None = None, patch=None) -> Path:
    with zipfile.ZipFile(src, "r") as zin, zipfile.ZipFile(dst, "w", zipfile.ZIP_DEFLATED) as zout:
        for info in zin.infolist():
            raw = zin.read(info.filename)
            if patch is not None:
                raw = patch(info.filename, raw)
            zout.writestr(info, raw)
        if add:
            for name, content in add.items():
                zout.writestr(name, content)
    return dst


def test_canonical_data_integer_cent_math():
    d = build_proposal_data()
    assert sum(d["school_profile"]["wing_counts"].values()) == d["school_profile"]["student_count"]
    p = d["pricing"]
    s = d["savings"]

    for y in range(3):
        key = f"y{y + 1}_cents"
        assert sum(item[key] for item in p["line_items"]) == p["annual_cost_cents"][y]
        assert sum(row[key] for row in s["rows"]) == s["annual_savings_cents"][y]
        assert s["annual_savings_cents"][y] - p["annual_cost_cents"][y] == s["annual_net_cents"][y]

    assert sum(p["annual_cost_cents"]) == p["total_cost_3yr_cents"]
    assert sum(s["annual_savings_cents"]) == s["total_savings_3yr_cents"]
    assert s["total_savings_3yr_cents"] - p["total_cost_3yr_cents"] == s["total_net_3yr_cents"]
    assert s["cumulative_net_cents"][-1] == s["total_net_3yr_cents"]
    assert all(isinstance(v, int) for v in p["annual_cost_cents"])
    assert all(isinstance(v, int) for v in s["annual_savings_cents"])


def test_docx_and_pptx_end_to_end_verification(tmp_path: Path):
    data = build_proposal_data()
    docx_tpl = create_docx_template(tmp_path / "tpl.docx")
    pptx_tpl = create_pptx_template(tmp_path / "tpl.pptx")
    docx_out = generate_proposal_docx(tmp_path / "proposal.docx", data=data, template_path=docx_tpl)
    pptx_out = generate_pitch_pptx(tmp_path / "pitch.pptx", data=data, template_path=pptx_tpl)

    res = verify_cross_document_consistency(docx_out, pptx_out)
    assert res["overall_passed"], f"DOCX={res['docx']['errors']} PPTX={res['pptx']['errors']}"
    assert res["docx"]["metrics"]["embedded_charts"] == 2
    assert res["pptx"]["metrics"]["native_charts"] == 2
    assert res["pptx"]["metrics"]["embedded_chart_workbooks"] == 2
    assert res["pptx"]["metrics"]["slides"] == 10
    assert res["pptx"]["metrics"]["notes_count"] == 10
    assert res["pptx"]["metrics"]["clip_heuristic_warnings"] == 0


def test_reusable_templates_accept_custom_school_data(tmp_path: Path):
    docx_tpl = create_docx_template(tmp_path / "shared.docx")
    pptx_tpl = create_pptx_template(tmp_path / "shared.pptx")

    custom = copy.deepcopy(build_proposal_data())
    custom["meta"]["prepared_for"] = "Cedar Crest Academy"
    custom["meta"]["proposal_id"] = "CP-ERP-2026-SYN-099"
    # Adjust enrollment + license cleanly
    custom["school_profile"]["student_count"] = 1000
    custom["school_profile"]["wing_counts"] = {
        "Primary (Grades 1–5)": 400,
        "Middle (Grades 6–8)": 350,
        "Senior Secondary (Grades 9–12)": 250,
    }
    custom["pricing"]["line_items"][0]["y1_cents"] = 1000 * 1800
    custom["pricing"]["line_items"][0]["total_cents"] = (
        custom["pricing"]["line_items"][0]["y1_cents"]
        + custom["pricing"]["line_items"][0]["y2_cents"]
        + custom["pricing"]["line_items"][0]["y3_cents"]
    )
    custom["pricing"]["annual_cost_cents"][0] = sum(i["y1_cents"] for i in custom["pricing"]["line_items"])
    custom["pricing"]["total_cost_3yr_cents"] = sum(custom["pricing"]["annual_cost_cents"])
    custom["savings"]["annual_net_cents"][0] = custom["savings"]["annual_savings_cents"][0] - custom["pricing"]["annual_cost_cents"][0]
    custom["savings"]["cumulative_net_cents"][0] = custom["savings"]["annual_net_cents"][0]
    custom["savings"]["cumulative_net_cents"][1] = custom["savings"]["cumulative_net_cents"][0] + custom["savings"]["annual_net_cents"][1]
    custom["savings"]["cumulative_net_cents"][2] = custom["savings"]["cumulative_net_cents"][1] + custom["savings"]["annual_net_cents"][2]
    custom["savings"]["total_net_3yr_cents"] = sum(custom["savings"]["annual_net_cents"])

    d_out = generate_proposal_docx(tmp_path / "cedar.docx", data=custom, template_path=docx_tpl)
    p_out = generate_pitch_pptx(tmp_path / "cedar.pptx", data=custom, template_path=pptx_tpl)

    assert verify_docx(d_out, custom).passed
    assert verify_pptx(p_out, custom).passed

    doc_text = "\n".join(p.text for p in Document(str(d_out)).paragraphs)
    for tbl in Document(str(d_out)).tables:
        for row in tbl.rows:
            doc_text += "\n" + " ".join(c.text for c in row.cells)
    assert "Cedar Crest Academy" in doc_text
    assert "CP-ERP-2026-SYN-099" in doc_text

    prs = Presentation(str(p_out))
    s1_text = "\n".join(sh.text_frame.text for sh in prs.slides[0].shapes if sh.has_text_frame)
    assert "Cedar Crest Academy" in s1_text
    assert cents_to_usd(custom["pricing"]["total_cost_3yr_cents"]) in s1_text


def test_security_rejects_external_link_in_docx(tmp_path: Path):
    src = generate_proposal_docx(tmp_path / "clean.docx")
    bad_rels = (
        b'<?xml version="1.0" encoding="UTF-8"?>'
        b'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        b'<Relationship Id="rId999" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" '
        b'Target="https://evil.example/payload" TargetMode="External"/>'
        b"</Relationships>"
    )
    evil = _rewrite_zip(src, tmp_path / "ext_link.docx", add={"word/_rels/extra.xml.rels": bad_rels})
    rep = verify_docx(evil)
    assert not rep.passed
    assert any("no_external_links" in e for e in rep.errors)


def test_security_rejects_vba_macro_in_docx(tmp_path: Path):
    src = generate_proposal_docx(tmp_path / "clean.docx")
    evil = _rewrite_zip(src, tmp_path / "macro.docx", add={"word/vbaProject.bin": b"fake-macro"})
    rep = verify_docx(evil)
    assert not rep.passed
    assert any("no_macros" in e for e in rep.errors)


def test_security_rejects_unexpected_ole_embedding_in_pptx(tmp_path: Path):
    src = generate_pitch_pptx(tmp_path / "clean.pptx")
    evil = _rewrite_zip(src, tmp_path / "ole.pptx", add={"ppt/embeddings/oleObject1.bin": b"ole-bytes"})
    rep = verify_pptx(evil)
    assert not rep.passed
    assert any("no_unexpected_embeddings" in e for e in rep.errors)


def test_security_rejects_path_traversal_entry(tmp_path: Path):
    src = generate_proposal_docx(tmp_path / "clean.docx")
    evil = _rewrite_zip(src, tmp_path / "trav.docx", add={"../escape.xml": b"<x/>"})
    rep = verify_docx(evil)
    assert not rep.passed
    assert any("archive_path_safety" in e for e in rep.errors)


def test_security_rejects_utf16_dtd_entity(tmp_path: Path):
    src = generate_proposal_docx(tmp_path / "clean.docx")
    payload = '<?xml version="1.0" encoding="UTF-16"?><!DOCTYPE x [<!ENTITY a "b">]><root/>'.encode("utf-16")
    evil = _rewrite_zip(src, tmp_path / "dtd.docx", add={"word/customXml/evil.xml": payload})
    rep = verify_docx(evil)
    assert not rep.passed
    assert any("no_dtd_or_entity" in e for e in rep.errors)


def test_verifier_detects_tampered_pricing_total_in_docx_and_pptx(tmp_path: Path):
    data = build_proposal_data()
    expected_str = cents_to_usd(data["pricing"]["total_cost_3yr_cents"])
    wrong_str = cents_to_usd(data["pricing"]["total_cost_3yr_cents"] + 100)  # off by $1

    d_path = generate_proposal_docx(tmp_path / "tamper.docx", data=data)
    doc = Document(str(d_path))
    replaced = False
    for tbl in doc.tables:
        hdr = [c.text.strip() for c in tbl.rows[0].cells]
        if hdr == ["Code", "Line Item Description", "Year 1", "Year 2", "Year 3", "3-Yr Total"]:
            tbl.rows[-1].cells[-1].paragraphs[0].runs[0].text = wrong_str
            replaced = True
    assert replaced
    doc.save(str(d_path))
    d_rep = verify_docx(d_path, data)
    assert not d_rep.passed
    assert any("docx_pricing_table_sums" in e or "docx_pricing_matches_source" in e for e in d_rep.errors)

    p_path = generate_pitch_pptx(tmp_path / "tamper.pptx", data=data)
    prs = Presentation(str(p_path))
    p_replaced = False
    for slide in prs.slides:
        for sh in slide.shapes:
            if sh.has_table:
                tbl = sh.table
                hdr = [tbl.cell(0, c).text.strip() for c in range(len(tbl.columns))]
                if hdr == ["Code", "Line Item", "Year 1", "Year 2", "Year 3", "3-Yr Total"]:
                    assert tbl.cell(len(tbl.rows) - 1, 5).text.strip() == expected_str
                    tbl.cell(len(tbl.rows) - 1, 5).text_frame.paragraphs[0].runs[0].text = wrong_str
                    p_replaced = True
    assert p_replaced
    prs.save(str(p_path))
    p_rep = verify_pptx(p_path, data)
    assert not p_rep.passed
    assert any("pptx_pricing_matches_source" in e for e in p_rep.errors)


@pytest.fixture(scope="module")
def chart_pitch(tmp_path_factory: pytest.TempPathFactory) -> Path:
    return generate_pitch_pptx(tmp_path_factory.mktemp("chart_security") / "pitch.pptx")


@pytest.mark.parametrize(
    ("part", "payload", "check"),
    [
        ("xl/vbaProject.bin", b"inert test bytes", "no_macros"),
        (
            "[Content_Types].xml",
            b'<Types><Override PartName="/xl/workbook.xml" '
            b'ContentType="application/vnd.ms-excel.sheet.macroEnabled.main+xml"/></Types>',
            "no_macros",
        ),
        (
            "xl/_rels/extra.xml.rels",
            b'<Relationships><Relationship Target="relative.xlsx" TargetMode="External"/></Relationships>',
            "no_external_links",
        ),
        (
            "xl/_rels/extra.xml.rels",
            b'<Relationships><Relationship Target="https://example.invalid/workbook.xlsx"/></Relationships>',
            "no_external_links",
        ),
        ("../outside.xml", b"<x/>", "archive_path_safety"),
        ("xl\\outside.xml", b"<x/>", "archive_path_safety"),
        ("XL/WORKBOOK.XML", b"<x/>", "archive_path_safety"),
        ("xl/embeddings/object.bin", b"inert test bytes", "no_unexpected_embeddings"),
        ("xl/custom.xml", '<!DOCTYPE x [<!ENTITY sample "text">]><x/>'.encode("utf-16"), "no_dtd_or_entity"),
        ("xl/large.bin", b"0" * (1024 * 1024 + 1), "compression_ratio"),
        (None, b"not a workbook", "valid_zip"),
    ],
)
def test_security_audits_embedded_chart_workbook(
    chart_pitch: Path, tmp_path: Path, part: str | None, payload: bytes, check: str
):
    with zipfile.ZipFile(chart_pitch) as pitch:
        workbook = next(name for name in pitch.namelist() if name.startswith("ppt/embeddings/"))

    def patch(name: str, raw: bytes) -> bytes:
        if name != workbook:
            return raw
        if part is None:
            return payload
        updated = BytesIO()
        with zipfile.ZipFile(BytesIO(raw)) as original, zipfile.ZipFile(
            updated, "w", zipfile.ZIP_DEFLATED
        ) as output:
            for member in original.infolist():
                if member.filename != part:
                    output.writestr(member, original.read(member))
            entry = zipfile.ZipInfo(part)
            entry.filename = part  # Keep the raw path even when ZipInfo normalizes Windows separators.
            entry.compress_type = zipfile.ZIP_DEFLATED
            output.writestr(entry, payload)
        return updated.getvalue()

    altered = _rewrite_zip(chart_pitch, tmp_path / "with-altered-chart.pptx", patch=patch)
    report = verify_pptx(altered)
    assert not report.passed
    assert any(error.startswith(f"{check}: {workbook}:") for error in report.errors), report.errors


def test_security_accepts_both_clean_chart_workbooks(chart_pitch: Path):
    report = verify_pptx(chart_pitch)
    assert report.passed, report.errors
    assert report.metrics["audited_chart_workbooks"] == 2

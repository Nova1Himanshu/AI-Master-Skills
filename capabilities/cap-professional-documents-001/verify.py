"""Independent verifier for generated DOCX and PPTX artifacts.

Checks (treating output files as untrusted OOXML archives):
1. Archive & security posture:
   - Valid ZIP structure within bounded entry count, size, and ratio limits.
   - No path traversal entries, drive letters, backslashes, or null bytes.
   - No VBA macros or macro-enabled content types.
   - No unexpected embedded objects (only chart .xlsx files inside ppt/embeddings/).
   - No external relationships (TargetMode="External") — zero unintended external links.
   - No <!DOCTYPE or <!ENTITY declarations across decoded XML parts (encoding-aware).
2. Structural & content validity:
   - DOCX: opens in python-docx, verifies headings, tables, embedded chart PNGs, headers/footers.
   - PPTX: opens in python-pptx, verifies slide count, speaker notes, native charts, tables.
3. Cross-document numerical accuracy:
   - Independently recomputes totals from canonical integer-cent formulas in data.py.
   - Verifies exact numeric agreement in DOCX pricing/savings tables, PPTX pricing table,
     AND PPTX native embedded chart series values.
4. PPTX layout & text-clipping heuristic checks:
   - Verifies every shape lies within slide bounds.
   - Checks sibling non-overlapping text/chart/table regions.
   - Estimates wrapped text height using real Calibri font metrics (Pillow) to detect clipping.
"""

from __future__ import annotations

import json
import re
import stat
import zipfile
import zlib
from dataclasses import dataclass, field
from io import BytesIO
from pathlib import Path
from typing import Any
from xml.etree import ElementTree as ET

from docx import Document
from PIL import ImageFont
from pptx import Presentation
from pptx.enum.shapes import MSO_SHAPE_TYPE

from data import build_proposal_data, cents_to_exact_dollars, cents_to_usd

EMU_PER_INCH = 914400
EMU_PER_PT = 12700

MAX_MEMBERS = 400
MAX_ENTRY_BYTES = 20 * 1024 * 1024
MAX_TOTAL_BYTES = 80 * 1024 * 1024
MAX_RATIO = 100.0

FORBIDDEN_ARCHIVE_PATTERNS = (
    "vbaproject",
    "macrosheet",
    "activex",
    "oleobject",
)
CHART_WORKBOOK = re.compile(r"ppt/embeddings/microsoft_excel_(?:work)?sheet\d*\.xlsx")


@dataclass
class VerificationReport:
    path: str
    kind: str
    passed: bool = True
    checks: list[dict[str, Any]] = field(default_factory=list)
    errors: list[str] = field(default_factory=list)
    warnings: list[str] = field(default_factory=list)
    metrics: dict[str, Any] = field(default_factory=dict)

    def add_check(self, name: str, ok: bool, detail: str = "") -> None:
        self.checks.append({"name": name, "ok": ok, "detail": detail})
        if not ok:
            self.passed = False
            self.errors.append(f"{name}: {detail}")

    def add_warning(self, msg: str) -> None:
        self.warnings.append(msg)

    def to_dict(self) -> dict[str, Any]:
        return {
            "path": self.path,
            "kind": self.kind,
            "passed": self.passed,
            "checks": self.checks,
            "errors": self.errors,
            "warnings": self.warnings,
            "metrics": self.metrics,
        }


def _decode_xml_bytes(raw: bytes) -> str:
    if raw.startswith((b"\xff\xfe\x00\x00", b"\x00\x00\xfe\xff")):
        return raw.decode("utf-32")
    if raw.startswith((b"\xff\xfe", b"\xfe\xff")):
        return raw.decode("utf-16")
    if raw.startswith(b"\xef\xbb\xbf"):
        return raw.decode("utf-8-sig")
    return raw.decode("utf-8")


def _safe_member_name(name: str) -> bool:
    parts = name.removesuffix("/").split("/")
    return not any(char in name for char in "\x00\\:") and all(
        part and part.rstrip(" .") == part for part in parts
    )


def audit_ooxml_security(file_path: Path, report: VerificationReport, *, allow_ppt_chart_xlsx: bool = False) -> list[str]:
    """Audit the outer package and, for PPTX, its chart workbooks before parsing."""
    if not file_path.exists():
        report.add_check("file_exists", False, f"Missing file: {file_path}")
        return []
    return _audit_ooxml_package(file_path, report, allow_ppt_chart_xlsx=allow_ppt_chart_xlsx)


def _audit_ooxml_package(
    source: Path | BytesIO, report: VerificationReport, *, allow_ppt_chart_xlsx: bool = False,
    member_budget: int = MAX_MEMBERS, byte_budget: int = MAX_TOTAL_BYTES,
) -> list[str]:
    """Share the same archive and XML checks between Office packages."""
    try:
        with zipfile.ZipFile(source) as archive:
            return _audit_ooxml_members(archive, report, allow_ppt_chart_xlsx, member_budget, byte_budget)
    except (zipfile.BadZipFile, OSError, RuntimeError, zlib.error) as exc:
        report.add_check("valid_zip", False, str(exc))
        return []


def _audit_ooxml_members(
    zf: zipfile.ZipFile, report: VerificationReport, allow_ppt_chart_xlsx: bool,
    member_budget: int, byte_budget: int,
) -> list[str]:
    members: list[str] = []
    total_actual = 0
    bad_paths: list[str] = []
    macros: list[str] = []
    unexpected_embeddings: list[str] = []
    external_links: list[str] = []
    dtd_hits: list[str] = []
    xml_parse_errors: list[str] = []
    hyperlinks_ext: list[str] = []
    names_seen: set[str] = set()
    nested_members = 0
    workbook_count = 0

    infos = zf.infolist()
    if len(infos) > member_budget:
        report.add_check("archive_member_count", False, f"{len(infos)} > {member_budget}")
        return []

    for info in infos:
        members.append(info.filename)
        low = info.filename.lower()
        unix_mode = info.external_attr >> 16
        if (
            not _safe_member_name(info.orig_filename)
            or low in names_seen
            or (info.create_system == 3 and stat.S_IFMT(unix_mode) not in (0, stat.S_IFREG, stat.S_IFDIR))
            or info.flag_bits & 1
        ):
            bad_paths.append(info.orig_filename)
            continue
        names_seen.add(low)

        if any(pat in low for pat in FORBIDDEN_ARCHIVE_PATTERNS):
            macros.append(info.filename)

        is_chart_workbook = allow_ppt_chart_xlsx and CHART_WORKBOOK.fullmatch(low)
        if "embeddings/" in low and not low.endswith("/"):
            if not is_chart_workbook:
                unexpected_embeddings.append(info.filename)

        # Bounded actual read
        if info.file_size > min(MAX_ENTRY_BYTES, byte_budget - total_actual):
            report.add_check("archive_size_bounds", False, f"Exceeded size cap on {info.filename}")
            return members
        if info.file_size > 1024 * 1024 and info.file_size > MAX_RATIO * info.compress_size:
            report.add_check("compression_ratio", False, f"High compression ratio on {info.filename}")
            return members

        with zf.open(info, "r") as stream:
            chunks = []
            read_len = 0
            while True:
                chunk = stream.read(65536)
                if not chunk:
                    break
                read_len += len(chunk)
                total_actual += len(chunk)
                if read_len > MAX_ENTRY_BYTES or total_actual > byte_budget:
                    report.add_check("archive_size_bounds", False, f"Exceeded size cap on {info.filename}")
                    return members
                chunks.append(chunk)
            raw = b"".join(chunks)

        if is_chart_workbook:
            nested = VerificationReport(path=info.filename, kind="xlsx")
            workbook_members = _audit_ooxml_package(
                BytesIO(raw), nested,
                member_budget=member_budget - len(infos) - nested_members,
                byte_budget=byte_budget - total_actual,
            )
            nested_members += len(workbook_members)
            total_actual += nested.metrics.get("expanded_bytes", 0)
            for check in nested.checks:
                if not check["ok"]:
                    report.add_check(check["name"], False, f"{info.filename}: {check['detail']}")
            if not nested.passed:
                return members
            if not {"[Content_Types].xml", "_rels/.rels", "xl/workbook.xml"}.issubset(workbook_members):
                report.add_check("chart_workbook_structure", False, f"{info.filename}: missing XLSX package parts")
                return members
            workbook_count += 1

        if low.endswith((".xml", ".rels")):
            try:
                text = _decode_xml_bytes(raw)
            except UnicodeDecodeError as exc:
                xml_parse_errors.append(f"{info.filename}: decode error {exc}")
                continue
            if "\x00" in text:
                xml_parse_errors.append(f"{info.filename}: unexpected NUL in decoded XML")
                continue

            if re.search(r"<!\s*(DOCTYPE|ENTITY)\b", text, re.IGNORECASE):
                dtd_hits.append(info.filename)
                continue

            try:
                root = ET.fromstring(text)
            except ET.ParseError as exc:
                xml_parse_errors.append(f"{info.filename}: {exc}")
                continue

            if low.endswith(".rels"):
                for rel in root:
                    mode = rel.attrib.get("TargetMode", "").strip()
                    target = rel.attrib.get("Target", "").strip()
                    rel_type = rel.attrib.get("Type", "").lower()
                    if any(pattern in rel_type for pattern in FORBIDDEN_ARCHIVE_PATTERNS):
                        macros.append(f"{info.filename} -> {rel_type}")
                    if mode.lower() == "external":
                        external_links.append(f"{info.filename} -> {target}")
                    if re.match(r"^(?:[a-z][a-z0-9+.-]*:|//|\\)", target, re.IGNORECASE):
                        hyperlinks_ext.append(f"{info.filename} -> {target}")

            if low == "[content_types].xml":
                content_types = [part.attrib.get("ContentType", "").lower() for part in root]
                if any(
                    pattern in content_type
                    for content_type in content_types
                    for pattern in (*FORBIDDEN_ARCHIVE_PATTERNS, "macroenabled")
                ):
                    macros.append("[Content_Types].xml macro type")

    report.add_check("archive_member_count", True, f"{len(members)} members ({total_actual:,} bytes expanded)")
    report.add_check("archive_path_safety", not bad_paths, f"bad_paths={bad_paths}")
    report.add_check("no_macros", not macros, f"macro_hits={macros}")
    report.add_check("no_unexpected_embeddings", not unexpected_embeddings, f"unexpected={unexpected_embeddings}")
    report.add_check("no_external_links", not external_links and not hyperlinks_ext, f"ext={external_links + hyperlinks_ext}")
    report.add_check("no_dtd_or_entity", not dtd_hits, f"dtd_hits={dtd_hits}")
    report.add_check("xml_well_formed", not xml_parse_errors, f"errors={xml_parse_errors}")
    if allow_ppt_chart_xlsx:
        report.add_check("chart_workbook_security", True, f"audited={workbook_count}")
        report.metrics["audited_chart_workbooks"] = workbook_count
    if isinstance(zf.filename, str):
        report.metrics["zip_bytes"] = Path(zf.filename).stat().st_size
    report.metrics["member_count"] = len(members)
    report.metrics["expanded_bytes"] = total_actual
    return members


def _parse_usd_cell(text: str) -> int | None:
    cleaned = text.strip().replace(",", "")
    m = re.fullmatch(r"(-?)\$([0-9]+)(?:\.([0-9]{2}))?", cleaned)
    if not m:
        return None
    sign = -1 if m.group(1) == "-" else 1
    dollars = int(m.group(2))
    cents = int(m.group(3) or "0")
    return sign * (dollars * 100 + cents)


def _load_calibri(pt_size: float, *, bold: bool = False) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    # Approximate 96 DPI pixel height for point size
    px = max(8, int(round(pt_size * 96.0 / 72.0)))
    candidates = (
        [r"C:\Windows\Fonts\calibrib.ttf", r"C:\Windows\Fonts\arialbd.ttf"]
        if bold
        else [r"C:\Windows\Fonts\calibri.ttf", r"C:\Windows\Fonts\arial.ttf"]
    )
    for fp in candidates:
        if Path(fp).exists():
            return ImageFont.truetype(fp, size=px)
    return ImageFont.load_default()


def _estimate_wrapped_lines(text: str, font: ImageFont.FreeTypeFont | ImageFont.ImageFont, max_w_px: float) -> int:
    total = 0
    for para in text.split("\n"):
        if not para.strip():
            total += 1
            continue
        words = para.split(" ")
        line = ""
        lines = 1
        for w in words:
            trial = f"{line} {w}".strip()
            width = font.getlength(trial) if hasattr(font, "getlength") else len(trial) * 7
            if width <= max_w_px or not line:
                line = trial
            else:
                lines += 1
                line = w
        total += lines
    return max(1, total)


def verify_docx(file_path: str | Path, data: dict[str, Any] | None = None) -> VerificationReport:
    """Verify DOCX structure, security, content, and exact numerical reconciliation."""
    payload = data or build_proposal_data()
    p = Path(file_path)
    report = VerificationReport(path=str(p), kind="docx")

    members = audit_ooxml_security(p, report, allow_ppt_chart_xlsx=False)
    if not report.passed:
        return report

    doc = Document(str(p))
    headings = [(para.style.name, para.text.strip()) for para in doc.paragraphs if para.style.name.startswith("Heading") and para.text.strip()]
    h1s = [t for s, t in headings if s == "Heading 1"]
    h2s = [t for s, t in headings if s == "Heading 2"]
    media_imgs = [m for m in members if m.startswith("word/media/") and m.lower().endswith(".png")]
    has_page_field = False
    for m in members:
        if re.match(r"^word/footer\d*\.xml$", m):
            with zipfile.ZipFile(p, "r") as zf:
                ftxt = _decode_xml_bytes(zf.read(m))
                if "PAGE" in ftxt and "NUMPAGES" in ftxt:
                    has_page_field = True

    report.add_check("docx_headings", len(h1s) >= 7 and len(h2s) >= 5, f"H1={len(h1s)}, H2={len(h2s)}")
    report.add_check("docx_tables", len(doc.tables) >= 8, f"tables={len(doc.tables)}")
    report.add_check("docx_embedded_charts", len(media_imgs) >= 2, f"png_charts={len(media_imgs)}")
    report.add_check("docx_page_number_fields", has_page_field, f"has_page_numpages={has_page_field}")

    # Numerical reconciliation on pricing & savings tables
    pricing = payload["pricing"]
    savings = payload["savings"]

    # Independent recompute check
    expected_y1_cost = sum(item["y1_cents"] for item in pricing["line_items"])
    expected_total_cost = sum(item["y1_cents"] + item["y2_cents"] + item["y3_cents"] for item in pricing["line_items"])
    expected_total_savings = sum(r["y1_cents"] + r["y2_cents"] + r["y3_cents"] for r in savings["rows"])
    expected_net = expected_total_savings - expected_total_cost

    found_pricing_total: list[int | None] | None = None
    found_savings_total: list[int | None] | None = None
    found_net_total: list[int | None] | None = None
    wing_sum_ok = False

    for tbl in doc.tables:
        if not tbl.rows:
            continue
        first_hdr = [c.text.strip() for c in tbl.rows[0].cells]
        if first_hdr[:2] == ["Academic Wing", "Students"]:
            last = [c.text.strip() for c in tbl.rows[-1].cells]
            wing_vals = [int(r.cells[1].text.strip().replace(",", "")) for r in tbl.rows[1:-1]]
            last_val = int(last[1].replace(",", ""))
            wing_sum_ok = sum(wing_vals) == last_val == payload["school_profile"]["student_count"]

        if first_hdr == ["Code", "Line Item Description", "Year 1", "Year 2", "Year 3", "3-Yr Total"]:
            # Verify column sums of every numeric column
            last = [c.text.strip() for c in tbl.rows[-1].cells]
            found_pricing_total = [_parse_usd_cell(v) for v in last[2:6]]
            col_sums_ok = True
            for ci in range(2, 6):
                col_sum = sum(_parse_usd_cell(r.cells[ci].text) or 0 for r in tbl.rows[1:-1])
                if col_sum != found_pricing_total[ci - 2]:
                    col_sums_ok = False
            report.add_check("docx_pricing_table_sums", col_sums_ok, f"totals={found_pricing_total}")

        if first_hdr == ["Benefit Category", "Year 1", "Year 2", "Year 3", "3-Yr Total"]:
            for r in tbl.rows[1:]:
                label = r.cells[0].text.strip()
                vals = [_parse_usd_cell(c.text) for c in r.cells[1:5]]
                if label == "Total Projected Savings":
                    found_savings_total = vals
                elif label == "Net Annual Benefit":
                    found_net_total = vals

    report.add_check("docx_wing_enrollment_sum", wing_sum_ok, f"expected={payload['school_profile']['student_count']}")
    expected_p = [
        pricing["annual_cost_cents"][0],
        pricing["annual_cost_cents"][1],
        pricing["annual_cost_cents"][2],
        expected_total_cost,
    ]
    report.add_check(
        "docx_pricing_matches_source",
        found_pricing_total == expected_p and expected_y1_cost == pricing["annual_cost_cents"][0],
        f"found={found_pricing_total} expected={expected_p}",
    )
    expected_s = [
        savings["annual_savings_cents"][0],
        savings["annual_savings_cents"][1],
        savings["annual_savings_cents"][2],
        expected_total_savings,
    ]
    expected_n = [
        savings["annual_net_cents"][0],
        savings["annual_net_cents"][1],
        savings["annual_net_cents"][2],
        expected_net,
    ]
    report.add_check("docx_savings_matches_source", found_savings_total == expected_s, f"found={found_savings_total} expected={expected_s}")
    report.add_check("docx_net_matches_source", found_net_total == expected_n, f"found={found_net_total} expected={expected_n}")

    # Synthetic label check
    all_text = "\n".join(para.text for para in doc.paragraphs)
    for tbl in doc.tables:
        for row in tbl.rows:
            for cell in row.cells:
                all_text += "\n" + cell.text
    report.add_check(
        "docx_synthetic_notice",
        payload["meta"]["synthetic_notice"] in all_text,
        "Synthetic disclaimer present in document",
    )

    report.metrics.update({
        "headings_h1": len(h1s),
        "headings_h2": len(h2s),
        "tables": len(doc.tables),
        "embedded_charts": len(media_imgs),
        "paragraphs": len(doc.paragraphs),
    })
    return report


def verify_pptx(file_path: str | Path, data: dict[str, Any] | None = None) -> VerificationReport:
    """Verify PPTX structure, security, native charts, numerical accuracy, and layout/clipping."""
    payload = data or build_proposal_data()
    p = Path(file_path)
    report = VerificationReport(path=str(p), kind="pptx")

    members = audit_ooxml_security(p, report, allow_ppt_chart_xlsx=True)
    if not report.passed:
        return report

    prs = Presentation(str(p))
    sw = int(prs.slide_width)
    sh = int(prs.slide_height)
    report.add_check("pptx_slide_count", len(prs.slides) == 10, f"slides={len(prs.slides)}")
    report.add_check(
        "pptx_widescreen_16x9",
        abs((sw / sh) - (16.0 / 9.0)) < 0.01,
        f"width={sw/EMU_PER_INCH:.3f}in height={sh/EMU_PER_INCH:.3f}in",
    )

    notes_count = 0
    native_charts = 0
    chart_series_values: list[list[float]] = []
    found_pricing_total: list[int | None] | None = None
    bounds_violations: list[str] = []
    clip_warnings: list[str] = []
    overlap_warnings: list[str] = []
    all_text = ""

    for s_idx, slide in enumerate(prs.slides, start=1):
        if slide.has_notes_slide and slide.notes_slide.notes_text_frame.text.strip():
            notes_count += 1

        content_boxes: list[tuple[str, int, int, int, int]] = []
        for shape in slide.shapes:
            l, t, w, h = int(shape.left), int(shape.top), int(shape.width), int(shape.height)
            # Tolerance of ~0.015 in (13716 EMU) for floating point EMU conversion
            tol = 14000
            if l < -tol or t < -tol or (l + w) > sw + tol or (t + h) > sh + tol:
                bounds_violations.append(
                    f"Slide {s_idx} {shape.name}: ({l/EMU_PER_INCH:.2f},{t/EMU_PER_INCH:.2f},{w/EMU_PER_INCH:.2f},{h/EMU_PER_INCH:.2f})"
                )

            if shape.has_chart:
                native_charts += 1
                chart = shape.chart
                for ser in chart.series:
                    chart_series_values.append([float(v) for v in ser.values])
                content_boxes.append((f"chart:{shape.name}", l, t, l + w, t + h))

            if shape.has_table:
                tbl = shape.table
                content_boxes.append((f"table:{shape.name}", l, t, l + w, t + h))
                hdr = [tbl.cell(0, c).text.strip() for c in range(len(tbl.columns))]
                if hdr == ["Code", "Line Item", "Year 1", "Year 2", "Year 3", "3-Yr Total"]:
                    last_r = len(tbl.rows) - 1
                    found_pricing_total = [_parse_usd_cell(tbl.cell(last_r, c).text) for c in range(2, 6)]
                for r in range(len(tbl.rows)):
                    for c in range(len(tbl.columns)):
                        all_text += "\n" + tbl.cell(r, c).text

            if shape.has_text_frame and shape.shape_type == MSO_SHAPE_TYPE.TEXT_BOX:
                tf = shape.text_frame
                txt = tf.text.strip()
                if not txt:
                    continue
                all_text += "\n" + txt
                # Heuristic wrapped height estimation using real Calibri metrics
                ml = int(tf.margin_left or 0)
                mr = int(tf.margin_right or 0)
                mt = int(tf.margin_top or 0)
                mb = int(tf.margin_bottom or 0)
                avail_w_px = max(12.0, ((w - ml - mr) / EMU_PER_INCH) * 96.0)
                avail_h_px = max(8.0, ((h - mt - mb) / EMU_PER_INCH) * 96.0)
                est_h_px = 0.0
                for para in tf.paragraphs:
                    pt_sz = 12.0
                    is_bold = False
                    if para.runs:
                        r0 = para.runs[0]
                        if r0.font.size is not None:
                            pt_sz = float(r0.font.size.pt)
                        is_bold = bool(r0.font.bold)
                    font = _load_calibri(pt_sz, bold=is_bold)
                    n_lines = _estimate_wrapped_lines(para.text, font, avail_w_px)
                    line_sp = float(para.line_spacing) if isinstance(para.line_spacing, (int, float)) else 1.15
                    est_h_px += n_lines * (pt_sz * 96.0 / 72.0) * line_sp * 1.10
                if est_h_px > avail_h_px * 1.25:
                    clip_warnings.append(
                        f"Slide {s_idx}: possible vertical clip '{txt[:38]}' (est {est_h_px:.0f}px > box {avail_h_px:.0f}px)"
                    )

        # Pairwise check between distinct charts and tables on the same slide
        for i in range(len(content_boxes)):
            for j in range(i + 1, len(content_boxes)):
                n1, x1a, y1a, x1b, y1b = content_boxes[i]
                n2, x2a, y2a, x2b, y2b = content_boxes[j]
                ix = max(0, min(x1b, x2b) - max(x1a, x2a))
                iy = max(0, min(y1b, y2b) - max(y1a, y2a))
                if ix * iy > 0:
                    overlap_warnings.append(f"Slide {s_idx}: overlap between {n1} and {n2}")

    pricing = payload["pricing"]
    savings = payload["savings"]
    expected_p = [
        pricing["annual_cost_cents"][0],
        pricing["annual_cost_cents"][1],
        pricing["annual_cost_cents"][2],
        pricing["total_cost_3yr_cents"],
    ]
    report.add_check("pptx_speaker_notes", notes_count == len(prs.slides), f"notes={notes_count}/{len(prs.slides)}")
    report.add_check("pptx_native_charts", native_charts >= 2, f"native_charts={native_charts}")
    report.add_check("pptx_bounds_check", not bounds_violations, f"violations={bounds_violations}")
    report.add_check("pptx_chart_table_no_overlap", not overlap_warnings, f"overlaps={overlap_warnings}")
    report.add_check("pptx_pricing_matches_source", found_pricing_total == expected_p, f"found={found_pricing_total} expected={expected_p}")

    # Verify native embedded chart series match exact source-of-truth dollars
    expected_cost_series = [cents_to_exact_dollars(c) for c in pricing["annual_cost_cents"]]
    expected_sav_series = [cents_to_exact_dollars(c) for c in savings["annual_savings_cents"]]
    expected_cf_series = [
        -cents_to_exact_dollars(pricing["one_time_cost_cents"]),
        *[cents_to_exact_dollars(c) for c in savings["cumulative_net_cents"]],
    ]
    chart_math_ok = (
        expected_cost_series in chart_series_values
        and expected_sav_series in chart_series_values
        and expected_cf_series in chart_series_values
    )
    report.add_check(
        "pptx_native_chart_values_match_source",
        chart_math_ok,
        f"found_series={chart_series_values}",
    )
    report.add_check(
        "pptx_synthetic_notice",
        payload["meta"]["synthetic_notice"] in all_text,
        "Synthetic disclaimer present in deck",
    )

    for w in clip_warnings:
        report.add_warning(w)
    report.add_check("pptx_no_severe_clipping_heuristic", not clip_warnings, f"warnings={clip_warnings}")

    # Confirm embedded Excel workbooks exist for native charts
    chart_xlsx = [m for m in members if m.lower().startswith("ppt/embeddings/") and m.lower().endswith(".xlsx")]
    report.add_check("pptx_chart_workbooks_embedded", len(chart_xlsx) == native_charts, f"xlsx={len(chart_xlsx)} charts={native_charts}")

    report.metrics.update({
        "slides": len(prs.slides),
        "notes_count": notes_count,
        "native_charts": native_charts,
        "embedded_chart_workbooks": len(chart_xlsx),
        "clip_heuristic_warnings": len(clip_warnings),
    })
    return report


def verify_cross_document_consistency(docx_path: str | Path, pptx_path: str | Path) -> dict[str, Any]:
    data = build_proposal_data()
    r_docx = verify_docx(docx_path, data)
    r_pptx = verify_pptx(pptx_path, data)
    overall = r_docx.passed and r_pptx.passed
    return {
        "overall_passed": overall,
        "canonical_totals": {
            "student_count": data["school_profile"]["student_count"],
            "year1_cost_usd": cents_to_usd(data["pricing"]["annual_cost_cents"][0]),
            "year2_cost_usd": cents_to_usd(data["pricing"]["annual_cost_cents"][1]),
            "year3_cost_usd": cents_to_usd(data["pricing"]["annual_cost_cents"][2]),
            "total_cost_3yr_usd": cents_to_usd(data["pricing"]["total_cost_3yr_cents"]),
            "total_savings_3yr_usd": cents_to_usd(data["savings"]["total_savings_3yr_cents"]),
            "total_net_3yr_usd": cents_to_usd(data["savings"]["total_net_3yr_cents"]),
            "roi_3yr_pct": data["savings"]["roi_3yr_pct"],
            "payback_months": data["savings"]["payback_months"],
        },
        "docx": r_docx.to_dict(),
        "pptx": r_pptx.to_dict(),
    }


if __name__ == "__main__":
    base = Path("capability-runs/cap-professional-documents-001/outputs")
    summary = verify_cross_document_consistency(
        base / "school-erp-proposal.docx",
        base / "school-erp-pitch.pptx",
    )
    print(json.dumps(summary, indent=2))
    raise SystemExit(0 if summary["overall_passed"] else 1)

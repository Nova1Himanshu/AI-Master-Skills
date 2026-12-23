"""Editable DOCX school ERP business proposal generator (python-docx).

Loads a reusable DOCX template and populates it strictly from the canonical
synthetic data dictionary returned by data.build_proposal_data().
"""

from __future__ import annotations

from io import BytesIO
from pathlib import Path
from typing import Any

from docx import Document
from docx.enum.table import WD_ALIGN_VERTICAL, WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import parse_xml
from docx.oxml.ns import nsdecls
from docx.shared import Inches, Pt, RGBColor

from charts import render_cashflow_line_chart, render_grouped_bar_chart
from data import build_proposal_data, cents_to_exact_dollars, cents_to_usd
from templates import create_docx_template, set_paragraph_bottom_border
from theme import DEFAULT_THEME, Theme


def _rgb(hex_val: str) -> RGBColor:
    h = hex_val.lstrip("#")
    return RGBColor(int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


def _set_cell_bg(cell, hex_color: str) -> None:
    tcpr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color.lstrip("#")}"/>')
    tcpr.append(shd)


def _set_cell_margins(cell, *, top: int = 85, bottom: int = 85, left: int = 120, right: int = 120) -> None:
    tcpr = cell._tc.get_or_add_tcPr()
    mar = parse_xml(
        f'<w:tcMar {nsdecls("w")}>'
        f'  <w:top w:w="{top}" w:type="dxa"/>'
        f'  <w:left w:w="{left}" w:type="dxa"/>'
        f'  <w:bottom w:w="{bottom}" w:type="dxa"/>'
        f'  <w:right w:w="{right}" w:type="dxa"/>'
        f"</w:tcMar>"
    )
    tcpr.append(mar)


def _set_cell_borders(
    cell,
    *,
    top: tuple[str, int] | None = None,
    bottom: tuple[str, int] | None = None,
    left: tuple[str, int] | None = None,
    right: tuple[str, int] | None = None,
) -> None:
    parts = []
    for side, spec in (("top", top), ("left", left), ("bottom", bottom), ("right", right)):
        if spec is None:
            parts.append(f'<w:{side} w:val="none"/>')
        else:
            col, sz = spec
            parts.append(f'<w:{side} w:val="single" w:sz="{sz}" w:space="0" w:color="{col.lstrip("#")}"/>')
    tcpr = cell._tc.get_or_add_tcPr()
    tcpr.append(parse_xml(f'<w:tcBorders {nsdecls("w")}>{"".join(parts)}</w:tcBorders>'))


def _prevent_row_split(row) -> None:
    trpr = row._tr.get_or_add_trPr()
    trpr.append(parse_xml(f'<w:cantSplit {nsdecls("w")}/>'))


def _repeat_header_row(row) -> None:
    trpr = row._tr.get_or_add_trPr()
    trpr.append(parse_xml(f'<w:tblHeader {nsdecls("w")}/>'))


def _set_table_col_widths(table, widths_inches: list[float]) -> None:
    table.autofit = False
    tblpr = table._tbl.tblPr
    total_dxa = sum(int(round(w * 1440)) for w in widths_inches)
    tblpr.append(parse_xml(f'<w:tblW {nsdecls("w")} w:w="{total_dxa}" w:type="dxa"/>'))
    tblpr.append(parse_xml(f'<w:tblLayout {nsdecls("w")} w:type="fixed"/>'))
    # Replace tblGrid to guarantee LibreOffice/Word honor exact column widths
    old_grid = table._tbl.find("{http://schemas.openxmlformats.org/wordprocessingml/2006/main}tblGrid")
    if old_grid is not None:
        table._tbl.remove(old_grid)
    grid_cols = "".join(f'<w:gridCol w:w="{int(round(w * 1440))}"/>' for w in widths_inches)
    tblpr.addnext(parse_xml(f'<w:tblGrid {nsdecls("w")}>{grid_cols}</w:tblGrid>'))
    for row in table.rows:
        for i, w in enumerate(widths_inches):
            dxa = int(round(w * 1440))
            tcpr = row.cells[i]._tc.get_or_add_tcPr()
            existing = tcpr.find("{http://schemas.openxmlformats.org/wordprocessingml/2006/main}tcW")
            if existing is not None:
                tcpr.remove(existing)
            tcpr.append(parse_xml(f'<w:tcW {nsdecls("w")} w:w="{dxa}" w:type="dxa"/>'))


def _add_styled_table(
    doc: Document,
    headers: list[str],
    rows: list[list[str]],
    col_widths: list[float],
    theme: Theme,
    *,
    alignments: list[WD_ALIGN_PARAGRAPH] | None = None,
    highlight_last_row: bool = False,
    font_size: float = 9.0,
):
    table = doc.add_table(rows=1 + len(rows), cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    aligns = alignments or [WD_ALIGN_PARAGRAPH.LEFT] * len(headers)

    # Header row
    hdr_row = table.rows[0]
    _repeat_header_row(hdr_row)
    _prevent_row_split(hdr_row)
    for i, text in enumerate(headers):
        cell = hdr_row.cells[i]
        cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        _set_cell_bg(cell, theme.primary_hex)
        _set_cell_margins(cell, top=100, bottom=100, left=105, right=105)
        _set_cell_borders(
            cell,
            top=(theme.primary_hex, 6),
            bottom=(theme.accent_hex, 12),
        )
        p = cell.paragraphs[0]
        p.alignment = aligns[i]
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(0)
        r = p.add_run(text)
        r.font.name = theme.font_family
        r.font.size = Pt(font_size)
        r.font.bold = True
        r.font.color.rgb = _rgb(theme.white_hex)

    # Data rows
    for r_idx, row_vals in enumerate(rows):
        row = table.rows[r_idx + 1]
        _prevent_row_split(row)
        is_total = highlight_last_row and r_idx == len(rows) - 1
        bg = theme.surface_warm_hex if is_total else (theme.surface_hex if r_idx % 2 == 1 else theme.white_hex)
        for c_idx, val in enumerate(row_vals):
            cell = row.cells[c_idx]
            cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
            _set_cell_bg(cell, bg)
            _set_cell_margins(cell, top=80, bottom=80, left=105, right=105)
            _set_cell_borders(
                cell,
                top=(theme.primary_hex, 8) if is_total else None,
                bottom=(theme.primary_hex, 10) if is_total else (theme.border_hex, 4),
            )
            p = cell.paragraphs[0]
            p.alignment = aligns[c_idx]
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.12
            r = p.add_run(val)
            r.font.name = theme.font_family
            r.font.size = Pt(font_size)
            r.font.bold = is_total or c_idx == 0 and not alignments
            r.font.color.rgb = _rgb(theme.primary_hex if is_total else theme.ink_hex)

    _set_table_col_widths(table, col_widths)
    sp = doc.add_paragraph()
    sp.paragraph_format.space_before = Pt(0)
    sp.paragraph_format.space_after = Pt(4)
    return table


def _add_callout(doc: Document, title: str, body: str, theme: Theme, *, warm: bool = False) -> None:
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = tbl.cell(0, 0)
    bg = theme.surface_warm_hex if warm else theme.surface_hex
    bar = theme.accent_hex if warm else theme.primary_hex
    _set_cell_bg(cell, bg)
    _set_cell_margins(cell, top=115, bottom=115, left=170, right=160)
    _set_cell_borders(
        cell,
        left=(bar, 24),
        top=(theme.border_hex, 4),
        bottom=(theme.border_hex, 4),
        right=(theme.border_hex, 4),
    )
    _prevent_row_split(tbl.rows[0])
    p = cell.paragraphs[0]
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(2)
    rt = p.add_run(title)
    rt.font.name = theme.font_family
    rt.font.size = Pt(9.5)
    rt.font.bold = True
    rt.font.color.rgb = _rgb(bar)

    p2 = cell.add_paragraph()
    p2.paragraph_format.space_before = Pt(0)
    p2.paragraph_format.space_after = Pt(0)
    p2.paragraph_format.line_spacing = 1.15
    rb = p2.add_run(body)
    rb.font.name = theme.font_family
    rb.font.size = Pt(9.2)
    rb.font.color.rgb = _rgb(theme.ink_hex)
    _set_table_col_widths(tbl, [7.10])

    sp = doc.add_paragraph()
    sp.paragraph_format.space_before = Pt(0)
    sp.paragraph_format.space_after = Pt(4)


def _add_kpi_strip(doc: Document, items: list[tuple[str, str, str]], theme: Theme) -> None:
    tbl = doc.add_table(rows=1, cols=len(items))
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    _prevent_row_split(tbl.rows[0])
    col_w = 7.10 / len(items)
    for idx, (label, value, sub) in enumerate(items):
        cell = tbl.cell(0, idx)
        _set_cell_bg(cell, theme.surface_hex)
        _set_cell_margins(cell, top=115, bottom=115, left=105, right=105)
        bar_col = theme.accent_hex if idx in (1, 3) else theme.primary_hex
        _set_cell_borders(
            cell,
            top=(bar_col, 18),
            bottom=(theme.border_hex, 4),
            left=(theme.white_hex, 12) if idx > 0 else None,
            right=(theme.white_hex, 12) if idx < len(items) - 1 else None,
        )
        p1 = cell.paragraphs[0]
        p1.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p1.paragraph_format.space_after = Pt(2)
        rl = p1.add_run(label.upper())
        rl.font.name = theme.font_family
        rl.font.size = Pt(7.5)
        rl.font.bold = True
        rl.font.color.rgb = _rgb(theme.muted_hex)

        p2 = cell.add_paragraph()
        p2.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p2.paragraph_format.space_after = Pt(2)
        rv = p2.add_run(value)
        rv.font.name = theme.font_family
        rv.font.size = Pt(16.5)
        rv.font.bold = True
        rv.font.color.rgb = _rgb(bar_col)

        p3 = cell.add_paragraph()
        p3.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p3.paragraph_format.space_after = Pt(0)
        rs = p3.add_run(sub)
        rs.font.name = theme.font_family
        rs.font.size = Pt(7.8)
        rs.font.color.rgb = _rgb(theme.muted_hex)

    _set_table_col_widths(tbl, [col_w] * len(items))
    sp = doc.add_paragraph()
    sp.paragraph_format.space_after = Pt(5)


def _add_section_heading(doc: Document, number: str, title: str, theme: Theme) -> None:
    p = doc.add_paragraph(style="Heading 1")
    r_num = p.add_run(f"{number}  ")
    r_num.font.color.rgb = _rgb(theme.accent_hex)
    r_txt = p.add_run(title)
    r_txt.font.color.rgb = _rgb(theme.primary_hex)
    set_paragraph_bottom_border(p, theme.border_hex, size_eighths_pt=8)


def _add_bullet(doc: Document, lead: str, text: str, theme: Theme) -> None:
    p = doc.add_paragraph()
    p.paragraph_format.left_indent = Inches(0.24)
    p.paragraph_format.first_line_indent = Inches(-0.14)
    p.paragraph_format.space_after = Pt(3.5)
    p.paragraph_format.line_spacing = 1.15
    b = p.add_run("▪  ")
    b.font.name = theme.font_family
    b.font.size = Pt(8.5)
    b.font.color.rgb = _rgb(theme.accent_hex)
    rl = p.add_run(f"{lead}: ")
    rl.font.name = theme.font_family
    rl.font.size = Pt(9.8)
    rl.font.bold = True
    rl.font.color.rgb = _rgb(theme.primary_hex)
    rt = p.add_run(text)
    rt.font.name = theme.font_family
    rt.font.size = Pt(9.8)
    rt.font.color.rgb = _rgb(theme.ink_hex)


def generate_proposal_docx(
    output_path: str | Path,
    *,
    data: dict[str, Any] | None = None,
    template_path: str | Path | None = None,
    theme: Theme = DEFAULT_THEME,
) -> Path:
    """Generate the editable school ERP business proposal DOCX."""
    payload = data or build_proposal_data()
    out = Path(output_path)
    out.parent.mkdir(parents=True, exist_ok=True)

    if template_path is None:
        tpl_path = out.parent / "proposal-template.docx"
        create_docx_template(
            tpl_path,
            theme=theme,
            header_label=f"{payload['meta']['product_name']} — Business Proposal  |  {payload['meta']['proposal_id']}",
            footer_label=payload["meta"]["synthetic_notice"],
        )
    else:
        tpl_path = Path(template_path)

    doc = Document(str(tpl_path))
    doc.core_properties.title = f"{payload['meta']['product_name']} Business Proposal — {payload['meta']['prepared_for']}"
    doc.core_properties.author = payload["meta"]["prepared_by"]
    doc.core_properties.subject = f"Synthetic School ERP Proposal ({payload['meta']['proposal_id']})"

    meta = payload["meta"]
    school = payload["school_profile"]
    pricing = payload["pricing"]
    savings = payload["savings"]

    # ── PAGE 1: COVER PAGE ──────────────────────────────────────────────
    # Top navy banner block
    banner = doc.add_table(rows=1, cols=1)
    banner.alignment = WD_TABLE_ALIGNMENT.CENTER
    bc = banner.cell(0, 0)
    _set_cell_bg(bc, theme.primary_hex)
    _set_cell_margins(bc, top=520, bottom=520, left=420, right=420)
    _set_cell_borders(bc, bottom=(theme.accent_hex, 36))

    pe = bc.paragraphs[0]
    pe.paragraph_format.space_after = Pt(14)
    re = pe.add_run("BUSINESS PROPOSAL  ·  DIGITAL CAMPUS MODERNIZATION")
    re.font.name = theme.font_family
    re.font.size = Pt(9.5)
    re.font.bold = True
    re.font.color.rgb = RGBColor(0xF6, 0xC6, 0xA8)

    pt = bc.add_paragraph()
    pt.paragraph_format.space_after = Pt(10)
    rt = pt.add_run(meta["product_name"])
    rt.font.name = theme.font_family
    rt.font.size = Pt(34)
    rt.font.bold = True
    rt.font.color.rgb = _rgb(theme.white_hex)

    ps = bc.add_paragraph()
    ps.paragraph_format.space_after = Pt(6)
    ps.paragraph_format.line_spacing = 1.2
    rs = ps.add_run(
        f"Integrated School Operations, Fee Ledger & Parent Portal Proposal\nfor {meta['prepared_for']}"
    )
    rs.font.name = theme.font_family
    rs.font.size = Pt(14)
    rs.font.color.rgb = RGBColor(0xE2, 0xE8, 0xF0)
    _set_table_col_widths(banner, [7.10])

    # Cover whitespace spacer
    sp = doc.add_paragraph()
    sp.paragraph_format.space_before = Pt(34)
    sp.paragraph_format.space_after = Pt(8)
    r_hl = sp.add_run("At a Glance")
    r_hl.font.name = theme.font_family
    r_hl.font.size = Pt(11.5)
    r_hl.font.bold = True
    r_hl.font.color.rgb = _rgb(theme.primary_hex)
    set_paragraph_bottom_border(sp, theme.accent_hex, size_eighths_pt=12)

    _add_kpi_strip(
        doc,
        [
            ("Enrolled Students", f"{school['student_count']:,}", f"Across 3 wings ({school['total_staff']} staff)"),
            ("3-Year Total Cost", cents_to_usd(pricing["total_cost_3yr_cents"]), "License + onboarding + SLA"),
            ("3-Year Projected Savings", cents_to_usd(savings["total_savings_3yr_cents"]), "Time, fees & legacy tools"),
            ("Estimated Payback", f"{savings['payback_months']} months", f"{savings['roi_3yr_pct']}% 3-year ROI"),
        ],
        theme,
    )

    sp2 = doc.add_paragraph()
    sp2.paragraph_format.space_before = Pt(95)

    meta_rows = [
        ["Prepared For", f"{meta['prepared_for']} ({meta['prepared_for_contact']})"],
        ["Prepared By", meta["prepared_by"]],
        ["Proposal Reference", meta["proposal_id"]],
        ["Proposal Date", meta["date"]],
        ["Valid Until", meta["valid_until"]],
        ["Academic Rollout Target", f"Academic Year {school['academic_year']} (12-month phased rollout)"],
        ["Data Classification", meta["synthetic_notice"]],
    ]
    _add_styled_table(
        doc,
        ["Proposal Attribute", "Details"],
        meta_rows,
        [2.35, 4.75],
        theme,
        font_size=9.3,
    )

    doc.add_page_break()

    # ── PAGE 2: EXECUTIVE SUMMARY ───────────────────────────────────────
    _add_section_heading(doc, "01", "Executive Summary", theme)

    p = doc.add_paragraph(
        f"{meta['prepared_for']} serves {school['student_count']:,} students across "
        f"{len(school['wing_counts'])} academic wings with {school['teachers']} teachers and "
        f"{school['admin_staff']} administrative staff. Today, core operational workflows rely on "
        "disconnected spreadsheets, paper attendance registers, and fragmented parent channels. "
        f"{meta['product_name']} replaces those silos with a single auditable platform delivered "
        "in four low-risk quarterly phases."
    )
    p.paragraph_format.space_after = Pt(6)

    _add_kpi_strip(
        doc,
        [
            ("Year 1 Total Cost", cents_to_usd(pricing["annual_cost_cents"][0]), "Includes one-time setup"),
            ("Year 1 Net Benefit", cents_to_usd(savings["annual_net_cents"][0]), "Positive in Year 1"),
            ("3-Year Net Benefit", cents_to_usd(savings["total_net_3yr_cents"]), "Cumulative savings minus TCO"),
            ("Rollout Duration", "12 months", "4 gated quarterly phases"),
        ],
        theme,
    )

    doc.add_paragraph("Key Objectives", style="Heading 2")
    _add_bullet(doc, "Financial accuracy", "Cut monthly fee reconciliation from 6 days to under 0.5 days by Year 2 using exact integer minor-unit ledgers.", theme)
    _add_bullet(doc, "Teacher productivity", "Eliminate duplicate manual entry for daily attendance and term report cards across all 92 teachers.", theme)
    _add_bullet(doc, "Parent trust", "Consolidate notices, receipts, attendance alerts, and homework into one role-based portal.", theme)
    _add_bullet(doc, "Low-risk transition", "Run a two-week parallel reconciliation in Phase 1 and Phase 2 before retiring legacy spreadsheets.", theme)

    doc.add_paragraph("Enrollment Baseline by Wing", style="Heading 2")
    wing_rows = [
        [wing, f"{count:,}", f"{count / school['student_count'] * 100:.1f}%"]
        for wing, count in school["wing_counts"].items()
    ]
    wing_rows.append(["Total Active Enrollment (Year 1)", f"{school['student_count']:,}", "100.0%"])
    _add_styled_table(
        doc,
        ["Academic Wing", "Students", "Share"],
        wing_rows,
        [4.10, 1.50, 1.50],
        theme,
        alignments=[WD_ALIGN_PARAGRAPH.LEFT, WD_ALIGN_PARAGRAPH.RIGHT, WD_ALIGN_PARAGRAPH.RIGHT],
        highlight_last_row=True,
    )

    _add_callout(
        doc,
        "RECOMMENDATION",
        f"Approve a 3-year phased deployment of {meta['product_name']} starting in Q1 of the "
        f"{school['academic_year']} planning cycle. Total 3-year investment of "
        f"{cents_to_usd(pricing['total_cost_3yr_cents'])} delivers projected savings of "
        f"{cents_to_usd(savings['total_savings_3yr_cents'])}, a net cumulative benefit of "
        f"{cents_to_usd(savings['total_net_3yr_cents'])}, and estimated payback in "
        f"{savings['payback_months']} months.",
        theme,
        warm=True,
    )

    # ── PAGE 3: CURRENT CHALLENGES & SOLUTION ───────────────────────────
    doc.add_page_break()
    _add_section_heading(doc, "02", "Institutional Challenges & Proposed Solution", theme)

    doc.add_paragraph(
        "The table below maps the school's four highest-friction operational workflows to "
        f"measurable impacts and the corresponding {meta['product_name']} module."
    )
    challenge_rows = [
        [c["area"], c["metric"], c["impact"], c["module"]] for c in payload["challenges"]
    ]
    _add_styled_table(
        doc,
        ["Operational Area", "Baseline Scale", "Current Impact", "Target Module"],
        challenge_rows,
        [1.45, 1.10, 2.95, 1.60],
        theme,
        font_size=8.8,
    )

    doc.add_paragraph("Five-Module Platform Scope", style="Heading 2")
    doc.add_paragraph(
        f"{meta['product_name']} ships as a unified modular suite sharing a single student identity "
        "record and role-based access policy, eliminating double data entry across departments."
    )
    module_rows = [
        [m["code"], m["name"], m["scope"], m["phase"]] for m in payload["modules"]
    ]
    _add_styled_table(
        doc,
        ["Code", "Module", "Core Scope & Deliverables", "Rollout"],
        module_rows,
        [0.58, 1.72, 3.68, 1.12],
        theme,
        alignments=[
            WD_ALIGN_PARAGRAPH.CENTER,
            WD_ALIGN_PARAGRAPH.LEFT,
            WD_ALIGN_PARAGRAPH.LEFT,
            WD_ALIGN_PARAGRAPH.CENTER,
        ],
        font_size=8.8,
    )

    _add_callout(
        doc,
        "DESIGN PRINCIPLE: NO BIG-BANG CUTOVER",
        "Each module operates independently on the shared student record. Legacy registers stay active "
        "in read-only parallel mode until wing heads and the Accounts Lead sign off on exit criteria.",
        theme,
    )

    # ── PAGE 4: IMPLEMENTATION ROADMAP ──────────────────────────────────
    doc.add_page_break()
    _add_section_heading(doc, "03", "Implementation Roadmap & Governance", theme)
    doc.add_paragraph(
        "A gated 12-month rollout balances speed-to-value with staff readiness. No phase advances "
        "to full cutover until its quantitative exit criteria are verified."
    )
    roadmap_rows = [
        [r["phase"], r["window"], r["deliverables"], r["owner"], r["exit_criteria"]]
        for r in payload["roadmap"]
    ]
    _add_styled_table(
        doc,
        ["Phase", "Window", "Key Deliverables", "Owners", "Exit Criteria"],
        roadmap_rows,
        [0.72, 1.05, 2.13, 1.30, 1.90],
        theme,
        font_size=8.5,
    )

    doc.add_paragraph("Training & Change Management", style="Heading 2")
    _add_bullet(doc, "Role-based cohorts", "Separate practical workshops for Registrar/Accounts, Primary teachers, Middle/Senior faculty, and Operations staff (120 staff total).", theme)
    _add_bullet(doc, "Wing champions", "Two designated peer leads per academic wing receive early sandbox access to handle day-one questions.", theme)
    _add_bullet(doc, "Parallel validation", "Two-week dual-tracking period for attendance and fee receipts before retiring paper registers.", theme)
    _add_bullet(doc, "Steady-state SLA", "Dedicated onboarding lead through Q4 handover, followed by standard SLA ticket tracking and quarterly health reviews.", theme)

    # ── PAGE 5: COMMERCIAL INVESTMENT ───────────────────────────────────
    doc.add_page_break()
    _add_section_heading(doc, "04", "Commercial Investment & 3-Year TCO", theme)
    doc.add_paragraph(
        "All pricing below is derived from exact integer USD cents in the canonical synthetic model. "
        "Per-student licensing scales with projected enrollment: "
        f"{school['projected_students'][0]:,} (Year 1), "
        f"{school['projected_students'][1]:,} (Year 2), and "
        f"{school['projected_students'][2]:,} (Year 3)."
    )

    price_rows = []
    for item in pricing["line_items"]:
        price_rows.append(
            [
                item["code"],
                item["description"],
                cents_to_usd(item["y1_cents"]),
                cents_to_usd(item["y2_cents"]),
                cents_to_usd(item["y3_cents"]),
                cents_to_usd(item["total_cents"]),
            ]
        )
    price_rows.append(
        [
            "TOTAL",
            "Total Annual & 3-Year Investment (USD)",
            cents_to_usd(pricing["annual_cost_cents"][0]),
            cents_to_usd(pricing["annual_cost_cents"][1]),
            cents_to_usd(pricing["annual_cost_cents"][2]),
            cents_to_usd(pricing["total_cost_3yr_cents"]),
        ]
    )

    _add_styled_table(
        doc,
        ["Code", "Line Item Description", "Year 1", "Year 2", "Year 3", "3-Yr Total"],
        price_rows,
        [0.72, 2.94, 0.86, 0.86, 0.86, 0.86],
        theme,
        alignments=[
            WD_ALIGN_PARAGRAPH.CENTER,
            WD_ALIGN_PARAGRAPH.LEFT,
            WD_ALIGN_PARAGRAPH.RIGHT,
            WD_ALIGN_PARAGRAPH.RIGHT,
            WD_ALIGN_PARAGRAPH.RIGHT,
            WD_ALIGN_PARAGRAPH.RIGHT,
        ],
        highlight_last_row=True,
        font_size=8.6,
    )

    _add_callout(
        doc,
        "COMMERCIAL ASSUMPTIONS & EXCLUSIONS",
        "1. One-time onboarding items (IMP-MIG, IMP-TRN, IMP-INT) total "
        f"{cents_to_usd(pricing['one_time_cost_cents'])} and occur only in Year 1.\n"
        "2. All figures are exclusive of applicable local taxes, SMS carrier pass-through fees, and third-party biometric hardware.\n"
        "3. Pricing is synthetic demonstration data and not a binding commercial quote.",
        theme,
    )

    # ── PAGE 6: PROJECTED ROI & CHARTS ──────────────────────────────────
    doc.add_page_break()
    _add_section_heading(doc, "05", "Projected ROI & Financial Impact", theme)
    doc.add_paragraph(
        "Projected benefits combine staff time reallocated from manual paperwork, improved fee "
        "recovery from automated reminders, and retired standalone printing/software expenses."
    )

    sav_rows = []
    for r in savings["rows"]:
        sav_rows.append(
            [
                r["category"],
                cents_to_usd(r["y1_cents"]),
                cents_to_usd(r["y2_cents"]),
                cents_to_usd(r["y3_cents"]),
                cents_to_usd(r["total_cents"]),
            ]
        )
    sav_rows.append(
        [
            "Total Projected Savings",
            cents_to_usd(savings["annual_savings_cents"][0]),
            cents_to_usd(savings["annual_savings_cents"][1]),
            cents_to_usd(savings["annual_savings_cents"][2]),
            cents_to_usd(savings["total_savings_3yr_cents"]),
        ]
    )
    sav_rows.append(
        [
            "Less: Annual Investment",
            cents_to_usd(-pricing["annual_cost_cents"][0]),
            cents_to_usd(-pricing["annual_cost_cents"][1]),
            cents_to_usd(-pricing["annual_cost_cents"][2]),
            cents_to_usd(-pricing["total_cost_3yr_cents"]),
        ]
    )
    sav_rows.append(
        [
            "Net Annual Benefit",
            cents_to_usd(savings["annual_net_cents"][0]),
            cents_to_usd(savings["annual_net_cents"][1]),
            cents_to_usd(savings["annual_net_cents"][2]),
            cents_to_usd(savings["total_net_3yr_cents"]),
        ]
    )
    _add_styled_table(
        doc,
        ["Benefit Category", "Year 1", "Year 2", "Year 3", "3-Yr Total"],
        sav_rows,
        [3.18, 0.98, 0.98, 0.98, 0.98],
        theme,
        alignments=[
            WD_ALIGN_PARAGRAPH.LEFT,
            WD_ALIGN_PARAGRAPH.RIGHT,
            WD_ALIGN_PARAGRAPH.RIGHT,
            WD_ALIGN_PARAGRAPH.RIGHT,
            WD_ALIGN_PARAGRAPH.RIGHT,
        ],
        highlight_last_row=True,
        font_size=8.6,
    )

    # Embedded high-DPI chart 1: Cost vs. Savings
    bar_png = render_grouped_bar_chart(
        "Annual Investment vs. Projected Savings (USD)",
        "3-year comparison derived from canonical synthetic model (exact USD cents rounded to dollar)",
        ["Year 1", "Year 2", "Year 3"],
        [
            ("Total Investment", [cents_to_exact_dollars(c) for c in pricing["annual_cost_cents"]], theme.primary_hex),
            ("Projected Savings", [cents_to_exact_dollars(c) for c in savings["annual_savings_cents"]], theme.accent_hex),
        ],
        theme=theme,
    )
    p_img1 = doc.add_paragraph()
    p_img1.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_img1.paragraph_format.space_before = Pt(4)
    p_img1.paragraph_format.space_after = Pt(2)
    p_img1.add_run().add_picture(BytesIO(bar_png), width=Inches(6.45))
    cap1 = doc.add_paragraph()
    cap1.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cap1.paragraph_format.space_after = Pt(8)
    rc1 = cap1.add_run("Figure 1: Annual investment versus projected operational savings (embedded 300-DPI PNG chart).")
    rc1.font.name = theme.font_family
    rc1.font.size = Pt(8.0)
    rc1.font.italic = True
    rc1.font.color.rgb = _rgb(theme.muted_hex)

    # Embedded high-DPI chart 2: Cumulative Net Benefit
    doc.add_page_break()
    _add_section_heading(doc, "06", "Cumulative Value Trajectory & Payback", theme)
    line_png = render_cashflow_line_chart(
        "Cumulative Net Benefit Trajectory (USD)",
        f"Estimated payback: {savings['payback_months']} months  ·  3-year ROI: {savings['roi_3yr_pct']}%  ·  One-time setup upfront",
        ["Day 0 (Setup)", "End Year 1", "End Year 2", "End Year 3"],
        [
            -cents_to_exact_dollars(pricing["one_time_cost_cents"]),
            cents_to_exact_dollars(savings["cumulative_net_cents"][0]),
            cents_to_exact_dollars(savings["cumulative_net_cents"][1]),
            cents_to_exact_dollars(savings["cumulative_net_cents"][2]),
        ],
        theme=theme,
    )
    p_img2 = doc.add_paragraph()
    p_img2.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_img2.paragraph_format.space_before = Pt(4)
    p_img2.paragraph_format.space_after = Pt(2)
    p_img2.add_run().add_picture(BytesIO(line_png), width=Inches(6.45))
    cap2 = doc.add_paragraph()
    cap2.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cap2.paragraph_format.space_after = Pt(8)
    rc2 = cap2.add_run("Figure 2: Cumulative cash flow trajectory showing upfront onboarding recovery and 3-year net value.")
    rc2.font.name = theme.font_family
    rc2.font.size = Pt(8.0)
    rc2.font.italic = True
    rc2.font.color.rgb = _rgb(theme.muted_hex)

    doc.add_paragraph("Operational KPI Targets", style="Heading 2")
    kpi_rows = [
        [k["metric"], k["baseline"], k["year1_target"], k["year2_target"]]
        for k in payload["kpis"]
    ]
    _add_styled_table(
        doc,
        ["Key Performance Indicator", "Current Baseline", "Year 1 Target", "Year 2 Target"],
        kpi_rows,
        [2.90, 1.40, 1.40, 1.40],
        theme,
        alignments=[
            WD_ALIGN_PARAGRAPH.LEFT,
            WD_ALIGN_PARAGRAPH.CENTER,
            WD_ALIGN_PARAGRAPH.CENTER,
            WD_ALIGN_PARAGRAPH.CENTER,
        ],
        font_size=8.8,
    )

    # ── PAGE 8: RISK, SECURITY & SIGN-OFF ───────────────────────────────
    doc.add_page_break()
    _add_section_heading(doc, "07", "Risk Register, Security & Next Steps", theme)
    risk_rows = [
        [r["risk"], r["likelihood"], r["impact"], r["mitigation"]] for r in payload["risks"]
    ]
    _add_styled_table(
        doc,
        ["Identified Risk", "Likelihood", "Impact", "Mitigation Control"],
        risk_rows,
        [2.20, 0.85, 0.80, 3.25],
        theme,
        alignments=[
            WD_ALIGN_PARAGRAPH.LEFT,
            WD_ALIGN_PARAGRAPH.CENTER,
            WD_ALIGN_PARAGRAPH.CENTER,
            WD_ALIGN_PARAGRAPH.LEFT,
        ],
        font_size=8.5,
    )

    doc.add_paragraph("Security & Data Governance Commitments", style="Heading 2")
    _add_bullet(doc, "Access control", "Role-based permissions separated by Trustee, Principal, Accounts, Teacher, and Parent roles with audit trails.", theme)
    _add_bullet(doc, "Document safety", "Generated office exports contain zero macros, zero embedded executables, and zero unintended external links.", theme)
    _add_bullet(doc, "Data ownership", "All student, fee, and academic records remain owned by the school with standard CSV/XLSX export portability.", theme)
    _add_bullet(doc, "Synthetic demo scope", "This proposal uses exclusively synthetic demonstration data. No production PII is included.", theme)

    doc.add_paragraph("Recommended Decision Path", style="Heading 2")
    step_rows = [[s, d] for s, d in payload["next_steps"]]
    _add_styled_table(
        doc,
        ["Milestone", "Action"],
        step_rows,
        [1.70, 5.40],
        theme,
        font_size=8.9,
    )

    doc.add_paragraph("Proposal Acceptance (Placeholder)", style="Heading 2")
    sig_rows = [
        [f"For {meta['prepared_for']}", f"For {meta['prepared_by']}"],
        ["Name / Title: _____________________________", "Name / Title: _____________________________"],
        ["Signature: ________________   Date: _________", "Signature: ________________   Date: _________"],
    ]
    _add_styled_table(
        doc,
        ["Client Representative", "Vendor Representative"],
        sig_rows,
        [3.55, 3.55],
        theme,
        font_size=8.8,
    )

    doc.save(str(out))
    return out


if __name__ == "__main__":
    default_out = Path("capability-runs/cap-professional-documents-001/outputs/school-erp-proposal.docx")
    path = generate_proposal_docx(default_out)
    print(f"Generated DOCX: {path.resolve()}")

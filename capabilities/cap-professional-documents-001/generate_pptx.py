"""Editable PPTX school ERP product pitch deck generator (python-pptx).

Loads a reusable 16:9 PPTX template and populates 10 executive slides using
native editable OOXML charts (backed by embedded XLSX workbooks via XlsxWriter)
and native PowerPoint tables, driven by the exact same canonical data dict
as the DOCX business proposal.
"""

from __future__ import annotations

from pathlib import Path
from typing import Any

from pptx import Presentation
from pptx.chart.data import CategoryChartData
from pptx.dml.color import RGBColor
from pptx.enum.chart import XL_CHART_TYPE, XL_LABEL_POSITION, XL_LEGEND_POSITION, XL_MARKER_STYLE, XL_TICK_LABEL_POSITION
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.oxml.xmlchemy import OxmlElement
from pptx.util import Inches, Pt

from data import build_proposal_data, cents_to_exact_dollars, cents_to_usd
from templates import create_pptx_template
from theme import DEFAULT_THEME, Theme


def _rgb(hex_val: str) -> RGBColor:
    h = hex_val.lstrip("#")
    return RGBColor(int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


def _set_slide_bg(slide, hex_color: str) -> None:
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = _rgb(hex_color)


def _add_rect(slide, left: float, top: float, width: float, height: float, fill_hex: str, *, line_hex: str | None = None, line_pt: float = 0.75):
    shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(left), Inches(top), Inches(width), Inches(height))
    shape.fill.solid()
    shape.fill.fore_color.rgb = _rgb(fill_hex)
    if line_hex:
        shape.line.color.rgb = _rgb(line_hex)
        shape.line.width = Pt(line_pt)
    else:
        shape.line.fill.background()
    # Keep shadows off for clean editorial aesthetic
    shape.shadow.inherit = False
    return shape


def _add_textbox(
    slide,
    left: float,
    top: float,
    width: float,
    height: float,
    text: str,
    *,
    theme: Theme = DEFAULT_THEME,
    font_size: float = 12,
    bold: bool = False,
    italic: bool = False,
    color_hex: str | None = None,
    align: PP_ALIGN = PP_ALIGN.LEFT,
    anchor: MSO_ANCHOR = MSO_ANCHOR.TOP,
    line_spacing: float = 1.15,
    margin_lr: float = 0.04,
    margin_tb: float = 0.02,
):
    tb = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(width), Inches(height))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = anchor
    tf.margin_left = Inches(margin_lr)
    tf.margin_right = Inches(margin_lr)
    tf.margin_top = Inches(margin_tb)
    tf.margin_bottom = Inches(margin_tb)

    lines = text.split("\n")
    for idx, line in enumerate(lines):
        p = tf.paragraphs[0] if idx == 0 else tf.add_paragraph()
        p.alignment = align
        p.line_spacing = line_spacing
        p.space_after = Pt(2 if idx < len(lines) - 1 else 0)
        r = p.add_run()
        r.text = line
        r.font.name = theme.font_family
        r.font.size = Pt(font_size)
        r.font.bold = bold
        r.font.italic = italic
        r.font.color.rgb = _rgb(color_hex or theme.ink_hex)
    return tb


def _add_chrome(
    slide,
    eyebrow: str,
    title: str,
    slide_num: int,
    total_slides: int,
    payload: dict[str, Any],
    theme: Theme,
    *,
    subtitle: str | None = None,
) -> None:
    _set_slide_bg(slide, theme.white_hex)
    # Top brand bar
    _add_rect(slide, 0.0, 0.0, 13.333, 0.08, theme.primary_hex)
    _add_rect(slide, 0.0, 0.0, 2.2, 0.08, theme.accent_hex)

    # Eyebrow & title
    _add_textbox(
        slide, 0.65, 0.30, 10.5, 0.28, eyebrow.upper(),
        theme=theme, font_size=10, bold=True, color_hex=theme.accent_hex, margin_lr=0.0,
    )
    _add_textbox(
        slide, 0.65, 0.54, 12.0, 0.52, title,
        theme=theme, font_size=26, bold=True, color_hex=theme.primary_hex, margin_lr=0.0,
    )
    if subtitle:
        _add_textbox(
            slide, 0.65, 1.04, 12.0, 0.32, subtitle,
            theme=theme, font_size=12.5, color_hex=theme.muted_hex, margin_lr=0.0,
        )
        _add_rect(slide, 0.65, 1.40, 12.03, 0.02, theme.border_hex)
    else:
        _add_rect(slide, 0.65, 1.12, 12.03, 0.02, theme.border_hex)

    # Footer bar
    _add_rect(slide, 0.65, 6.96, 12.03, 0.015, theme.border_hex)
    _add_textbox(
        slide, 0.65, 7.02, 8.8, 0.30,
        f"{payload['meta']['product_name']}  ·  {payload['meta']['prepared_for']}  ·  {payload['meta']['synthetic_notice']}",
        theme=theme, font_size=9.5, color_hex=theme.muted_hex, margin_lr=0.0,
    )
    _add_textbox(
        slide, 11.4, 7.02, 1.28, 0.30, f"{slide_num} / {total_slides}",
        theme=theme, font_size=9.5, bold=True, color_hex=theme.primary_hex, align=PP_ALIGN.RIGHT, margin_lr=0.0,
    )


def _set_cell_border_bottom(cell, color_hex: str, width_emu: int = 12700) -> None:
    tcpr = cell._tc.get_or_add_tcPr()
    for tag in ("a:lnL", "a:lnR", "a:lnT", "a:lnB"):
        old = tcpr.find(qn(tag))
        if old is not None:
            tcpr.remove(old)
        ln = OxmlElement(tag)
        if tag == "a:lnB":
            ln.set("w", str(width_emu))
            sf = OxmlElement("a:solidFill")
            clr = OxmlElement("a:srgbClr")
            clr.set("val", color_hex.lstrip("#"))
            sf.append(clr)
            ln.append(sf)
        else:
            ln.append(OxmlElement("a:noFill"))
        tcpr.append(ln)


def _add_notes(slide, text: str) -> None:
    notes = slide.notes_slide
    notes.notes_text_frame.text = text


def generate_pitch_pptx(
    output_path: str | Path,
    *,
    data: dict[str, Any] | None = None,
    template_path: str | Path | None = None,
    theme: Theme = DEFAULT_THEME,
) -> Path:
    """Generate the editable 10-slide widescreen PPTX product pitch deck."""
    payload = data or build_proposal_data()
    out = Path(output_path)
    out.parent.mkdir(parents=True, exist_ok=True)

    if template_path is None:
        tpl_path = out.parent / "pitch-template.pptx"
        create_pptx_template(
            tpl_path,
            theme=theme,
            title=f"{payload['meta']['product_name']} — Pitch Template",
        )
    else:
        tpl_path = Path(template_path)

    prs = Presentation(str(tpl_path))
    prs.core_properties.title = f"{payload['meta']['product_name']} Product Pitch — {payload['meta']['prepared_for']}"
    prs.core_properties.author = payload["meta"]["prepared_by"]
    prs.core_properties.subject = f"Synthetic School ERP Pitch Deck ({payload['meta']['proposal_id']})"

    blank = prs.slide_layouts[6]
    meta = payload["meta"]
    school = payload["school_profile"]
    pricing = payload["pricing"]
    savings = payload["savings"]
    total_slides = 10

    # ── SLIDE 1: TITLE SLIDE ────────────────────────────────────────────
    s1 = prs.slides.add_slide(blank)
    _set_slide_bg(s1, theme.primary_hex)
    _add_rect(s1, 0.0, 0.0, 0.24, 7.5, theme.accent_hex)
    # Subtle geometric accent panel on right
    _add_rect(s1, 9.55, 0.0, 3.783, 7.5, "142947")
    _add_rect(s1, 9.55, 0.0, 0.04, 7.5, theme.accent_hex)

    _add_textbox(
        s1, 0.85, 1.35, 8.2, 0.35, "EXECUTIVE PRODUCT PITCH  ·  SCHOOL ERP MODERNIZATION",
        theme=theme, font_size=11.5, bold=True, color_hex="F6C6A8", margin_lr=0.0,
    )
    _add_textbox(
        s1, 0.85, 1.88, 8.3, 1.35, meta["product_name"],
        theme=theme, font_size=50, bold=True, color_hex=theme.white_hex, margin_lr=0.0,
    )
    _add_textbox(
        s1, 0.85, 3.15, 8.1, 1.05,
        f"Unified Student Records, Auditable Fee Ledger & Parent Portal\nTailored for {meta['prepared_for']}",
        theme=theme, font_size=20, color_hex="DDE6F2", line_spacing=1.28, margin_lr=0.0,
    )
    _add_rect(s1, 0.85, 4.60, 2.2, 0.06, theme.accent_hex)
    _add_textbox(
        s1, 0.85, 4.92, 8.1, 0.90,
        f"Prepared for: {meta['prepared_for_contact']}\n"
        f"Prepared by: {meta['prepared_by']}  ·  {meta['date']}\n"
        f"Ref: {meta['proposal_id']}  ·  {meta['synthetic_notice']}",
        theme=theme, font_size=12, color_hex="B8C7DC", line_spacing=1.45, margin_lr=0.0,
    )

    # Right summary stat stack
    stat_pairs = [
        (f"{school['student_count']:,}", "Active Students (Year 1)"),
        (cents_to_usd(pricing["total_cost_3yr_cents"]), "3-Year Total Investment"),
        (f"{savings['roi_3yr_pct']}%", "Projected 3-Year ROI"),
        (f"{savings['payback_months']} mo", "Estimated Payback Period"),
    ]
    sy = 1.40
    for val, lbl in stat_pairs:
        _add_textbox(s1, 10.0, sy, 2.9, 0.62, val, theme=theme, font_size=30, bold=True, color_hex=theme.white_hex, margin_lr=0.0)
        _add_textbox(s1, 10.0, sy + 0.58, 2.9, 0.34, lbl, theme=theme, font_size=12, color_hex="F6C6A8", margin_lr=0.0)
        _add_rect(s1, 10.0, sy + 1.00, 2.55, 0.015, "2C4A76")
        sy += 1.28

    _add_notes(s1, "Welcome trustees and school leadership. All numbers in this deck are synthetic demonstration data matching the companion DOCX business proposal CP-ERP-2026-SYN-001.")

    # ── SLIDE 2: THE CHALLENGE ──────────────────────────────────────────
    s2 = prs.slides.add_slide(blank)
    _add_chrome(
        s2, "01 · Institutional Context", "Manual Silos Slow Down Operations & Visibility",
        2, total_slides, payload, theme,
        subtitle=f"{meta['prepared_for']}: {school['student_count']:,} students, {school['teachers']} teachers, and {school['admin_staff']} admin staff across 3 wings.",
    )
    positions = [(0.65, 1.80), (6.80, 1.80), (0.65, 4.30), (6.80, 4.30)]
    for (x, y), ch in zip(positions, payload["challenges"]):
        _add_rect(s2, x, y, 5.88, 2.18, theme.surface_hex, line_hex=theme.border_hex)
        _add_rect(s2, x, y, 0.10, 2.18, theme.accent_hex)
        _add_textbox(s2, x + 0.32, y + 0.24, 3.6, 0.36, ch["area"], theme=theme, font_size=18, bold=True, color_hex=theme.primary_hex, margin_lr=0.0)
        _add_textbox(s2, x + 3.85, y + 0.24, 1.78, 0.36, ch["metric"], theme=theme, font_size=15, bold=True, color_hex=theme.accent_hex, align=PP_ALIGN.RIGHT, margin_lr=0.0)
        _add_textbox(s2, x + 0.32, y + 0.78, 5.25, 0.85, ch["impact"], theme=theme, font_size=13.5, color_hex=theme.ink_hex, line_spacing=1.25, margin_lr=0.0)
        _add_textbox(s2, x + 0.32, y + 1.68, 5.25, 0.32, f"Addressed by: {ch['module']}", theme=theme, font_size=11.5, bold=True, color_hex=theme.secondary_hex, margin_lr=0.0)

    _add_notes(s2, "Highlight the four concrete pain points quantified in Section 2 of the proposal: fee reconciliation, attendance registers, report card turnaround, and fragmented parent channels.")

    # ── SLIDE 3: SOLUTION OVERVIEW ──────────────────────────────────────
    s3 = prs.slides.add_slide(blank)
    _add_chrome(
        s3, "02 · Platform Solution", "Five Integrated Modules on One Student Record",
        3, total_slides, payload, theme,
        subtitle="Modular rollout eliminates double data entry while avoiding a disruptive big-bang cutover.",
    )
    card_w = 2.26
    gap = 0.18
    sx = 0.65
    for idx, mod in enumerate(payload["modules"]):
        bar_col = theme.accent_hex if idx == 1 else theme.primary_hex
        _add_rect(s3, sx, 1.90, card_w, 3.85, theme.white_hex, line_hex=theme.border_hex, line_pt=1.0)
        _add_rect(s3, sx, 1.90, card_w, 0.56, bar_col)
        _add_textbox(s3, sx + 0.14, 2.02, card_w - 0.28, 0.34, mod["code"], theme=theme, font_size=14, bold=True, color_hex=theme.white_hex, align=PP_ALIGN.CENTER, margin_lr=0.0)
        _add_textbox(s3, sx + 0.16, 2.66, card_w - 0.32, 0.72, mod["name"], theme=theme, font_size=14.5, bold=True, color_hex=theme.primary_hex, line_spacing=1.15, margin_lr=0.0)
        _add_textbox(s3, sx + 0.16, 3.45, card_w - 0.32, 1.65, mod["scope"], theme=theme, font_size=11.5, color_hex=theme.ink_hex, line_spacing=1.22, margin_lr=0.0)
        _add_rect(s3, sx + 0.16, 5.20, card_w - 0.32, 0.36, theme.surface_hex)
        _add_textbox(s3, sx + 0.16, 5.24, card_w - 0.32, 0.28, mod["phase"], theme=theme, font_size=10.5, bold=True, color_hex=bar_col, align=PP_ALIGN.CENTER, margin_lr=0.0)
        sx += card_w + gap

    # Shared foundation band
    _add_rect(s3, 0.65, 6.00, 12.03, 0.68, theme.primary_hex)
    _add_textbox(
        s3, 0.85, 6.16, 11.63, 0.36,
        "SHARED FOUNDATION:   Unified Student Identity   ·   Role-Based Access Control   ·   Audit Logs   ·   CSV / XLSX Portability",
        theme=theme, font_size=12.5, bold=True, color_hex=theme.white_hex, align=PP_ALIGN.CENTER, margin_lr=0.0,
    )
    _add_notes(s3, "Walk through M1–M5 and stress that M2 Fee & Accounting Ledger enforces exact integer minor-unit calculations with audit reconciliation.")

    # ── SLIDE 4: OPERATIONAL IMPACT (KPIs) ──────────────────────────────
    s4 = prs.slides.add_slide(blank)
    _add_chrome(
        s4, "03 · Operational Impact", "Measurable Performance Targets by Year 1 & Year 2",
        4, total_slides, payload, theme,
        subtitle="Quantified operational improvements tracked against today's baseline.",
    )
    # Top KPI callout strip
    kpis_top = [
        ("Fee Reconciliation", "6d → <0.5d", "92% faster monthly close", theme.accent_hex),
        ("Report Card Cycle", "14d → 2d", "Eliminates manual rework", theme.primary_hex),
        ("On-Time Collections", "84% → 95%", "+11 pts fee recovery target", theme.success_hex),
        ("Attendance by 10 AM", "62% → 98%", "Automated parent alerts", theme.secondary_hex),
    ]
    kx = 0.65
    for lbl, val, sub, col in kpis_top:
        _add_rect(s4, kx, 1.75, 2.86, 1.50, theme.surface_hex, line_hex=theme.border_hex)
        _add_rect(s4, kx, 1.75, 2.86, 0.08, col)
        _add_textbox(s4, kx + 0.18, 1.94, 2.50, 0.28, lbl.upper(), theme=theme, font_size=10, bold=True, color_hex=theme.muted_hex, align=PP_ALIGN.CENTER, margin_lr=0.0)
        _add_textbox(s4, kx + 0.12, 2.26, 2.62, 0.50, val, theme=theme, font_size=24, bold=True, color_hex=col, align=PP_ALIGN.CENTER, margin_lr=0.0)
        _add_textbox(s4, kx + 0.12, 2.80, 2.62, 0.30, sub, theme=theme, font_size=11, color_hex=theme.ink_hex, align=PP_ALIGN.CENTER, margin_lr=0.0)
        kx += 3.06

    # Native PPTX KPI Table
    rows = len(payload["kpis"]) + 1
    tbl_shape = s4.shapes.add_table(rows, 4, Inches(0.65), Inches(3.55), Inches(12.03), Inches(3.05))
    tbl = tbl_shape.table
    col_widths = [5.13, 2.30, 2.30, 2.30]
    for i, cw in enumerate(col_widths):
        tbl.columns[i].width = Inches(cw)

    headers = ["Key Performance Indicator", "Current Baseline", "Year 1 Target", "Year 2 Target"]
    for c, h in enumerate(headers):
        cell = tbl.cell(0, c)
        cell.fill.solid()
        cell.fill.fore_color.rgb = _rgb(theme.primary_hex)
        cell.vertical_anchor = MSO_ANCHOR.MIDDLE
        _set_cell_border_bottom(cell, theme.accent_hex, 25400)
        p = cell.text_frame.paragraphs[0]
        p.alignment = PP_ALIGN.LEFT if c == 0 else PP_ALIGN.CENTER
        r = p.add_run()
        r.text = h
        r.font.name = theme.font_family
        r.font.size = Pt(13)
        r.font.bold = True
        r.font.color.rgb = _rgb(theme.white_hex)

    for ri, item in enumerate(payload["kpis"], start=1):
        bg = theme.surface_hex if ri % 2 == 0 else theme.white_hex
        vals = [item["metric"], item["baseline"], item["year1_target"], item["year2_target"]]
        for c, v in enumerate(vals):
            cell = tbl.cell(ri, c)
            cell.fill.solid()
            cell.fill.fore_color.rgb = _rgb(bg)
            cell.vertical_anchor = MSO_ANCHOR.MIDDLE
            _set_cell_border_bottom(cell, theme.border_hex, 6350)
            p = cell.text_frame.paragraphs[0]
            p.alignment = PP_ALIGN.LEFT if c == 0 else PP_ALIGN.CENTER
            r = p.add_run()
            r.text = v
            r.font.name = theme.font_family
            r.font.size = Pt(12.5)
            r.font.bold = (c == 0 or c == 3)
            r.font.color.rgb = _rgb(theme.success_hex if c == 3 else theme.ink_hex)

    _add_notes(s4, "Every KPI matches Section 6 of the DOCX proposal verbatim. Review realistic Year 1 ramp targets vs steady-state Year 2 targets.")

    # ── SLIDE 5: NATIVE CHART — COST VS SAVINGS ─────────────────────────
    s5 = prs.slides.add_slide(blank)
    _add_chrome(
        s5, "04 · Financial Business Case", "Annual Savings Exceed Total Investment Starting Year 1",
        5, total_slides, payload, theme,
        subtitle="Native editable PowerPoint chart backed by embedded workbook data matching the proposal model.",
    )
    chart_data = CategoryChartData()
    chart_data.categories = ["Year 1", "Year 2", "Year 3"]
    chart_data.add_series("Total Investment (USD)", [cents_to_exact_dollars(c) for c in pricing["annual_cost_cents"]])
    chart_data.add_series("Projected Savings (USD)", [cents_to_exact_dollars(c) for c in savings["annual_savings_cents"]])

    c_frame = s5.shapes.add_chart(
        XL_CHART_TYPE.COLUMN_CLUSTERED, Inches(0.65), Inches(1.70), Inches(8.15), Inches(4.95), chart_data
    )
    chart = c_frame.chart
    chart.has_title = False
    chart.has_legend = True
    chart.legend.position = XL_LEGEND_POSITION.TOP
    chart.legend.include_in_layout = False
    chart.legend.font.name = theme.font_family
    chart.legend.font.size = Pt(12)

    plot = chart.plots[0]
    plot.gap_width = 115
    plot.has_data_labels = True
    plot.data_labels.position = XL_LABEL_POSITION.OUTSIDE_END
    plot.data_labels.number_format = "$#,##0"
    plot.data_labels.font.name = theme.font_family
    plot.data_labels.font.size = Pt(11)
    plot.data_labels.font.bold = True

    series_colors = [theme.primary_hex, theme.accent_hex]
    for s_idx, col_hex in enumerate(series_colors):
        ser = chart.series[s_idx]
        ser.format.fill.solid()
        ser.format.fill.fore_color.rgb = _rgb(col_hex)
        ser.format.line.fill.background()

    val_axis = chart.value_axis
    val_axis.minimum_scale = 0
    val_axis.maximum_scale = 90000
    val_axis.major_unit = 15000
    val_axis.tick_labels.number_format = "$#,##0"
    val_axis.tick_labels.font.name = theme.font_family
    val_axis.tick_labels.font.size = Pt(10.5)
    val_axis.has_major_gridlines = True
    val_axis.major_gridlines.format.line.color.rgb = _rgb(theme.border_hex)
    chart.category_axis.tick_labels.font.name = theme.font_family
    chart.category_axis.tick_labels.font.size = Pt(12)

    # Right insight rail
    _add_rect(s5, 9.10, 1.75, 3.58, 4.88, theme.surface_hex, line_hex=theme.border_hex)
    _add_rect(s5, 9.10, 1.75, 3.58, 0.08, theme.accent_hex)
    _add_textbox(s5, 9.38, 2.02, 3.02, 0.34, "3-YEAR SUMMARY", theme=theme, font_size=11, bold=True, color_hex=theme.accent_hex, margin_lr=0.0)
    summary_items = [
        ("3-Yr Investment", cents_to_usd(pricing["total_cost_3yr_cents"]), theme.primary_hex),
        ("3-Yr Projected Savings", cents_to_usd(savings["total_savings_3yr_cents"]), theme.accent_hex),
        ("3-Yr Net Benefit", cents_to_usd(savings["total_net_3yr_cents"]), theme.success_hex),
    ]
    ry = 2.52
    for lbl, val, col in summary_items:
        _add_textbox(s5, 9.38, ry, 3.02, 0.28, lbl, theme=theme, font_size=11.5, color_hex=theme.muted_hex, margin_lr=0.0)
        _add_textbox(s5, 9.38, ry + 0.26, 3.02, 0.48, val, theme=theme, font_size=26, bold=True, color_hex=col, margin_lr=0.0)
        ry += 1.00

    _add_textbox(
        s5, 9.38, 5.58, 3.02, 0.85,
        "Largest savings drivers:\n• Admin/teacher time ($92k)\n• Fee leakage recovery ($68k)\n• Printing/legacy tools ($35k)",
        theme=theme, font_size=11, color_hex=theme.ink_hex, line_spacing=1.25, margin_lr=0.0,
    )
    _add_notes(s5, "This chart is a native editable PowerPoint clustered column chart — trustees can right-click -> Edit Data to inspect or stress-test assumptions.")

    # ── SLIDE 6: COMMERCIAL PRICING TABLE ───────────────────────────────
    s6 = prs.slides.add_slide(blank)
    _add_chrome(
        s6, "05 · Commercial Investment", "Transparent 3-Year Total Cost of Ownership (USD)",
        6, total_slides, payload, theme,
        subtitle=f"Enrollment scaling: {school['projected_students'][0]:,} (Y1) · {school['projected_students'][1]:,} (Y2) · {school['projected_students'][2]:,} (Y3) students at $18/student/yr.",
    )
    p_rows = len(pricing["line_items"]) + 2
    pt_shape = s6.shapes.add_table(p_rows, 6, Inches(0.65), Inches(1.75), Inches(12.03), Inches(4.05))
    pt = pt_shape.table
    p_widths = [1.20, 4.83, 1.50, 1.50, 1.50, 1.50]
    for i, cw in enumerate(p_widths):
        pt.columns[i].width = Inches(cw)

    p_headers = ["Code", "Line Item", "Year 1", "Year 2", "Year 3", "3-Yr Total"]
    for c, h in enumerate(p_headers):
        cell = pt.cell(0, c)
        cell.fill.solid()
        cell.fill.fore_color.rgb = _rgb(theme.primary_hex)
        cell.vertical_anchor = MSO_ANCHOR.MIDDLE
        _set_cell_border_bottom(cell, theme.accent_hex, 25400)
        p = cell.text_frame.paragraphs[0]
        p.alignment = PP_ALIGN.CENTER if c == 0 else (PP_ALIGN.LEFT if c == 1 else PP_ALIGN.RIGHT)
        r = p.add_run()
        r.text = h
        r.font.name = theme.font_family
        r.font.size = Pt(12.5)
        r.font.bold = True
        r.font.color.rgb = _rgb(theme.white_hex)

    for ri, item in enumerate(pricing["line_items"], start=1):
        bg = theme.surface_hex if ri % 2 == 0 else theme.white_hex
        vals = [
            item["code"], item["description"],
            cents_to_usd(item["y1_cents"]), cents_to_usd(item["y2_cents"]),
            cents_to_usd(item["y3_cents"]), cents_to_usd(item["total_cents"]),
        ]
        for c, v in enumerate(vals):
            cell = pt.cell(ri, c)
            cell.fill.solid()
            cell.fill.fore_color.rgb = _rgb(bg)
            cell.vertical_anchor = MSO_ANCHOR.MIDDLE
            _set_cell_border_bottom(cell, theme.border_hex, 6350)
            p = cell.text_frame.paragraphs[0]
            p.alignment = PP_ALIGN.CENTER if c == 0 else (PP_ALIGN.LEFT if c == 1 else PP_ALIGN.RIGHT)
            r = p.add_run()
            r.text = v
            r.font.name = theme.font_family
            r.font.size = Pt(12)
            r.font.color.rgb = _rgb(theme.ink_hex)

    # Total row
    t_vals = [
        "TOTAL", "Total Investment (USD)",
        cents_to_usd(pricing["annual_cost_cents"][0]),
        cents_to_usd(pricing["annual_cost_cents"][1]),
        cents_to_usd(pricing["annual_cost_cents"][2]),
        cents_to_usd(pricing["total_cost_3yr_cents"]),
    ]
    for c, v in enumerate(t_vals):
        cell = pt.cell(p_rows - 1, c)
        cell.fill.solid()
        cell.fill.fore_color.rgb = _rgb(theme.surface_warm_hex)
        cell.vertical_anchor = MSO_ANCHOR.MIDDLE
        _set_cell_border_bottom(cell, theme.primary_hex, 25400)
        p = cell.text_frame.paragraphs[0]
        p.alignment = PP_ALIGN.CENTER if c == 0 else (PP_ALIGN.LEFT if c == 1 else PP_ALIGN.RIGHT)
        r = p.add_run()
        r.text = v
        r.font.name = theme.font_family
        r.font.size = Pt(12.5)
        r.font.bold = True
        r.font.color.rgb = _rgb(theme.primary_hex)

    _add_rect(s6, 0.65, 6.02, 12.03, 0.68, theme.surface_hex, line_hex=theme.border_hex)
    _add_rect(s6, 0.65, 6.02, 0.10, 0.68, theme.primary_hex)
    _add_textbox(
        s6, 0.90, 6.13, 11.6, 0.44,
        f"One-time Year 1 onboarding totals {cents_to_usd(pricing['one_time_cost_cents'])}. Excludes local taxes, SMS carrier charges, and biometric hardware. Synthetic demo pricing only.",
        theme=theme, font_size=11.5, color_hex=theme.ink_hex, margin_lr=0.0,
    )
    _add_notes(s6, "Reconciles penny-for-penny with Section 4 of the DOCX proposal.")

    # ── SLIDE 7: NATIVE CHART — CUMULATIVE NET BENEFIT ──────────────────
    s7 = prs.slides.add_slide(blank)
    _add_chrome(
        s7, "06 · Value & Payback", f"Estimated Payback in {savings['payback_months']} Months & {savings['roi_3yr_pct']}% 3-Year ROI",
        7, total_slides, payload, theme,
        subtitle="Cumulative net cash flow assuming one-time onboarding cost at Day 0.",
    )
    cf_data = CategoryChartData()
    cf_data.categories = ["Day 0 (Setup)", "End Year 1", "End Year 2", "End Year 3"]
    cf_data.add_series(
        "Cumulative Net Benefit (USD)",
        [
            -cents_to_exact_dollars(pricing["one_time_cost_cents"]),
            cents_to_exact_dollars(savings["cumulative_net_cents"][0]),
            cents_to_exact_dollars(savings["cumulative_net_cents"][1]),
            cents_to_exact_dollars(savings["cumulative_net_cents"][2]),
        ],
    )
    cf_frame = s7.shapes.add_chart(
        XL_CHART_TYPE.LINE_MARKERS, Inches(0.65), Inches(1.75), Inches(9.05), Inches(4.85), cf_data
    )
    cf_chart = cf_frame.chart
    cf_chart.has_title = False
    cf_chart.has_legend = False
    cf_plot = cf_chart.plots[0]
    cf_plot.has_data_labels = True
    cf_plot.data_labels.position = XL_LABEL_POSITION.ABOVE
    cf_plot.data_labels.number_format = "$#,##0;-$#,##0;$0"
    cf_plot.data_labels.font.name = theme.font_family
    cf_plot.data_labels.font.size = Pt(12)
    cf_plot.data_labels.font.bold = True

    cf_ser = cf_chart.series[0]
    cf_ser.format.line.color.rgb = _rgb(theme.success_hex)
    cf_ser.format.line.width = Pt(3.0)
    cf_ser.marker.style = XL_MARKER_STYLE.CIRCLE
    cf_ser.marker.size = 10
    cf_ser.marker.format.fill.solid()
    cf_ser.marker.format.fill.fore_color.rgb = _rgb(theme.success_hex)
    cf_ser.marker.format.line.color.rgb = _rgb(theme.white_hex)

    va = cf_chart.value_axis
    va.minimum_scale = -30000
    va.maximum_scale = 110000
    va.major_unit = 20000
    va.tick_labels.number_format = "$#,##0;-$#,##0;$0"
    va.tick_labels.font.name = theme.font_family
    va.tick_labels.font.size = Pt(10.5)
    va.major_gridlines.format.line.color.rgb = _rgb(theme.border_hex)
    cf_chart.category_axis.tick_label_position = XL_TICK_LABEL_POSITION.LOW
    cf_chart.category_axis.tick_labels.font.name = theme.font_family
    cf_chart.category_axis.tick_labels.font.size = Pt(12)

    # Right callout cards
    _add_rect(s7, 9.95, 1.90, 2.73, 1.45, theme.surface_warm_hex, line_hex=theme.accent_hex)
    _add_textbox(s7, 10.12, 2.08, 2.38, 0.28, "PAYBACK PERIOD", theme=theme, font_size=10, bold=True, color_hex=theme.accent_hex, align=PP_ALIGN.CENTER, margin_lr=0.0)
    _add_textbox(s7, 10.12, 2.42, 2.38, 0.50, f"{savings['payback_months']} Months", theme=theme, font_size=26, bold=True, color_hex=theme.primary_hex, align=PP_ALIGN.CENTER, margin_lr=0.0)
    _add_textbox(s7, 10.12, 2.95, 2.38, 0.26, "Upfront setup recovered", theme=theme, font_size=10.5, color_hex=theme.muted_hex, align=PP_ALIGN.CENTER, margin_lr=0.0)

    _add_rect(s7, 9.95, 3.60, 2.73, 1.45, theme.surface_hex, line_hex=theme.success_hex)
    _add_textbox(s7, 10.12, 3.78, 2.38, 0.28, "3-YEAR NET VALUE", theme=theme, font_size=10, bold=True, color_hex=theme.success_hex, align=PP_ALIGN.CENTER, margin_lr=0.0)
    _add_textbox(s7, 10.12, 4.12, 2.38, 0.50, cents_to_usd(savings["total_net_3yr_cents"]), theme=theme, font_size=26, bold=True, color_hex=theme.success_hex, align=PP_ALIGN.CENTER, margin_lr=0.0)
    _add_textbox(s7, 10.12, 4.65, 2.38, 0.26, "Savings less total TCO", theme=theme, font_size=10.5, color_hex=theme.muted_hex, align=PP_ALIGN.CENTER, margin_lr=0.0)

    _add_rect(s7, 9.95, 5.30, 2.73, 1.25, theme.surface_hex, line_hex=theme.border_hex)
    _add_textbox(s7, 10.12, 5.45, 2.38, 0.28, "3-YEAR SIMPLE ROI", theme=theme, font_size=10, bold=True, color_hex=theme.muted_hex, align=PP_ALIGN.CENTER, margin_lr=0.0)
    _add_textbox(s7, 10.12, 5.76, 2.38, 0.50, f"{savings['roi_3yr_pct']}%", theme=theme, font_size=26, bold=True, color_hex=theme.primary_hex, align=PP_ALIGN.CENTER, margin_lr=0.0)

    _add_notes(s7, "Native editable line-with-markers chart. Day 0 captures $16,000 one-time onboarding; cumulative net benefit crosses break-even during Year 1.")

    # ── SLIDE 8: 12-MONTH ROADMAP ───────────────────────────────────────
    s8 = prs.slides.add_slide(blank)
    _add_chrome(
        s8, "07 · Delivery Plan", "12-Month Phased Rollout With Gated Exit Criteria",
        8, total_slides, payload, theme,
        subtitle=f"Structured for Academic Year {school['academic_year']} with zero disruption to live exams or fee collection.",
    )
    pw = 2.82
    pgap = 0.25
    px = 0.65
    for idx, rm in enumerate(payload["roadmap"]):
        head_col = theme.accent_hex if idx == 1 else theme.primary_hex
        _add_rect(s8, px, 1.92, pw, 4.45, theme.surface_hex, line_hex=theme.border_hex)
        _add_rect(s8, px, 1.92, pw, 0.72, head_col)
        _add_textbox(s8, px + 0.16, 1.99, pw - 0.32, 0.32, rm["phase"].upper(), theme=theme, font_size=14, bold=True, color_hex=theme.white_hex, margin_lr=0.0)
        _add_textbox(s8, px + 0.16, 2.30, pw - 0.32, 0.26, rm["window"], theme=theme, font_size=11, color_hex="E6ECF5", margin_lr=0.0)

        _add_textbox(s8, px + 0.16, 2.82, pw - 0.32, 0.26, "DELIVERABLES", theme=theme, font_size=9.5, bold=True, color_hex=theme.muted_hex, margin_lr=0.0)
        _add_textbox(s8, px + 0.16, 3.08, pw - 0.32, 1.05, rm["deliverables"], theme=theme, font_size=11.5, color_hex=theme.ink_hex, line_spacing=1.22, margin_lr=0.0)

        _add_textbox(s8, px + 0.16, 4.22, pw - 0.32, 0.26, "OWNERS", theme=theme, font_size=9.5, bold=True, color_hex=theme.muted_hex, margin_lr=0.0)
        _add_textbox(s8, px + 0.16, 4.48, pw - 0.32, 0.45, rm["owner"], theme=theme, font_size=11.5, bold=True, color_hex=theme.primary_hex, margin_lr=0.0)

        _add_textbox(s8, px + 0.16, 5.05, pw - 0.32, 0.26, "EXIT GATE", theme=theme, font_size=9.5, bold=True, color_hex=theme.muted_hex, margin_lr=0.0)
        _add_textbox(s8, px + 0.16, 5.30, pw - 0.32, 0.90, rm["exit_criteria"], theme=theme, font_size=11, color_hex=theme.ink_hex, line_spacing=1.20, margin_lr=0.0)
        px += pw + pgap

    _add_notes(s8, "Emphasize that each quarter finishes with a quantitative exit gate approved by the corresponding school owner.")

    # ── SLIDE 9: SECURITY, GOVERNANCE & RISKS ───────────────────────────
    s9 = prs.slides.add_slide(blank)
    _add_chrome(
        s9, "08 · Governance & Risk", "Built-In Data Controls & Practical Risk Mitigations",
        9, total_slides, payload, theme,
        subtitle="Designed for auditable school operations with zero vendor lock-in.",
    )
    # Left panel: Governance controls
    _add_rect(s9, 0.65, 1.80, 5.72, 4.86, theme.surface_hex, line_hex=theme.border_hex)
    _add_rect(s9, 0.65, 1.80, 5.72, 0.08, theme.primary_hex)
    _add_textbox(s9, 0.95, 2.08, 5.10, 0.38, "Security & Governance Defaults", theme=theme, font_size=18, bold=True, color_hex=theme.primary_hex, margin_lr=0.0)
    gov_items = [
        ("Role-Based Access Control", "Least-privilege separation across Trustee, Principal, Accounts, Teacher, and Parent roles."),
        ("Audit Trails & Reconciliation", "Immutable logs for fee receipts, waivers, and mark changes; exact integer ledger math."),
        ("Clean Export Portability", "Full school ownership via macro-free CSV / XLSX exports with zero external link injection."),
        ("Synthetic Evaluation First", "Complete sandbox walkthrough runs exclusively on synthetic data prior to go-live."),
    ]
    gy = 2.65
    for title_g, desc_g in gov_items:
        _add_rect(s9, 0.95, gy + 0.07, 0.12, 0.12, theme.accent_hex)
        _add_textbox(s9, 1.22, gy - 0.02, 4.85, 0.30, title_g, theme=theme, font_size=13, bold=True, color_hex=theme.primary_hex, margin_lr=0.0)
        _add_textbox(s9, 1.22, gy + 0.28, 4.85, 0.56, desc_g, theme=theme, font_size=11.5, color_hex=theme.ink_hex, line_spacing=1.18, margin_lr=0.0)
        gy += 0.94

    # Right panel: Risk Mitigations
    _add_rect(s9, 6.75, 1.80, 5.93, 4.86, theme.white_hex, line_hex=theme.border_hex)
    _add_rect(s9, 6.75, 1.80, 5.93, 0.08, theme.accent_hex)
    _add_textbox(s9, 7.05, 2.08, 5.30, 0.38, "Key Risks & Mitigations", theme=theme, font_size=18, bold=True, color_hex=theme.primary_hex, margin_lr=0.0)
    ry = 2.65
    for risk in payload["risks"]:
        badge_col = theme.accent_hex if risk["likelihood"] == "High" or risk["impact"] == "High" else theme.secondary_hex
        _add_rect(s9, 7.05, ry, 5.33, 0.88, theme.surface_hex)
        _add_rect(s9, 7.05, ry, 0.08, 0.88, badge_col)
        _add_textbox(s9, 7.25, ry + 0.06, 4.10, 0.34, risk["risk"], theme=theme, font_size=10.6, bold=True, color_hex=theme.primary_hex, margin_lr=0.0, line_spacing=1.08)
        _add_textbox(s9, 11.40, ry + 0.07, 0.88, 0.28, f"L:{risk['likelihood'][0]}  I:{risk['impact'][0]}", theme=theme, font_size=9.5, bold=True, color_hex=badge_col, align=PP_ALIGN.RIGHT, margin_lr=0.0)
        _add_textbox(s9, 7.25, ry + 0.40, 5.00, 0.44, risk["mitigation"], theme=theme, font_size=10.0, color_hex=theme.ink_hex, line_spacing=1.10, margin_lr=0.0)
        ry += 0.98

    _add_notes(s9, "Highlight that L=Likelihood and I=Impact match the full Risk Register table in Section 7 of the DOCX proposal.")

    # ── SLIDE 10: NEXT STEPS & DECISION ASK ─────────────────────────────
    s10 = prs.slides.add_slide(blank)
    _set_slide_bg(s10, theme.primary_hex)
    _add_rect(s10, 0.0, 0.0, 13.333, 0.10, theme.accent_hex)

    _add_textbox(s10, 0.80, 0.82, 8.0, 0.32, "09 · DECISION & NEXT STEPS", theme=theme, font_size=11.5, bold=True, color_hex="F6C6A8", margin_lr=0.0)
    _add_textbox(s10, 0.80, 1.24, 11.7, 0.72, "Four-Week Path to Kickoff", theme=theme, font_size=36, bold=True, color_hex=theme.white_hex, margin_lr=0.0)
    _add_textbox(
        s10, 0.80, 1.98, 11.0, 0.44,
        f"Recommended decision: approve synthetic pilot walkthrough and Q1 discovery sprint for {meta['prepared_for']}.",
        theme=theme, font_size=16, color_hex="DDE6F2", margin_lr=0.0,
    )

    sw = 2.75
    sgap = 0.25
    sx = 0.80
    for idx, (step_lbl, desc) in enumerate(payload["next_steps"]):
        _add_rect(s10, sx, 2.95, sw, 2.40, "142947", line_hex="2E4E7E")
        _add_rect(s10, sx, 2.95, sw, 0.08, theme.accent_hex if idx == 0 else "4F79B3")
        _add_textbox(s10, sx + 0.22, 3.20, sw - 0.44, 0.52, f"0{idx + 1}", theme=theme, font_size=26, bold=True, color_hex="F6C6A8", margin_lr=0.0)
        _add_textbox(s10, sx + 0.22, 3.78, sw - 0.44, 0.34, step_lbl, theme=theme, font_size=13, bold=True, color_hex=theme.white_hex, margin_lr=0.0)
        _add_textbox(s10, sx + 0.22, 4.20, sw - 0.44, 0.96, desc, theme=theme, font_size=12.5, color_hex="D2DEEE", line_spacing=1.22, margin_lr=0.0)
        sx += sw + sgap

    _add_rect(s10, 0.80, 5.88, 11.75, 0.02, "2E4E7E")
    _add_textbox(
        s10, 0.80, 6.08, 8.8, 0.55,
        f"{meta['prepared_by']}  ·  Ref: {meta['proposal_id']}  ·  Valid until {meta['valid_until']}\n{meta['synthetic_notice']}",
        theme=theme, font_size=11.5, color_hex="B8C7DC", line_spacing=1.35, margin_lr=0.0,
    )
    _add_textbox(
        s10, 10.6, 6.20, 1.95, 0.36, f"{total_slides} / {total_slides}",
        theme=theme, font_size=11, bold=True, color_hex="F6C6A8", align=PP_ALIGN.RIGHT, margin_lr=0.0,
    )
    _add_notes(s10, "Close with a clear Week 1 decision ask: confirm pilot scope and nominate data-migration lead. Reiterate synthetic-data-only disclaimer.")

    prs.save(str(out))
    return out


if __name__ == "__main__":
    default_out = Path("capability-runs/cap-professional-documents-001/outputs/school-erp-pitch.pptx")
    path = generate_pitch_pptx(default_out)
    print(f"Generated PPTX: {path.resolve()}")

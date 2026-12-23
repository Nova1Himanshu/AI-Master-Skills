"""Reusable DOCX and PPTX template builders.

Generates clean, brand-styled starter templates (.docx and .pptx) using
python-docx and python-pptx with zero custom Office file-format engines.
Callers can load these templates directly to produce consistent proposals
and slide decks for different schools or products.
"""

from __future__ import annotations

from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn
from docx.shared import Inches as DocxInches
from docx.shared import Pt as DocxPt
from docx.shared import RGBColor as DocxRGBColor
from pptx import Presentation
from pptx.dml.color import RGBColor as PptxRGBColor
from pptx.util import Inches as PptxInches

from theme import DEFAULT_THEME, Theme


def _docx_rgb(hex_val: str) -> DocxRGBColor:
    h = hex_val.lstrip("#")
    return DocxRGBColor(int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


def _pptx_rgb(hex_val: str) -> PptxRGBColor:
    h = hex_val.lstrip("#")
    return PptxRGBColor(int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


def _append_field(run, field_text: str) -> None:
    """Insert a standard Word XML field code (e.g. PAGE or NUMPAGES)."""
    fld_begin = OxmlElement("w:fldChar")
    fld_begin.set(qn("w:fldCharType"), "begin")
    instr = OxmlElement("w:instrText")
    instr.set(qn("xml:space"), "preserve")
    instr.text = f" {field_text} "
    fld_sep = OxmlElement("w:fldChar")
    fld_sep.set(qn("w:fldCharType"), "separate")
    fld_end = OxmlElement("w:fldChar")
    fld_end.set(qn("w:fldCharType"), "end")
    run._r.append(fld_begin)
    run._r.append(instr)
    run._r.append(fld_sep)
    run._r.append(fld_end)


def set_paragraph_bottom_border(paragraph, color_hex: str, size_eighths_pt: int = 12) -> None:
    ppr = paragraph._p.get_or_add_pPr()
    pbdr = parse_xml(
        f'<w:pBdr {nsdecls("w")}>'
        f'  <w:bottom w:val="single" w:sz="{size_eighths_pt}" w:space="4" w:color="{color_hex}"/>'
        f"</w:pBdr>"
    )
    ppr.append(pbdr)


def create_docx_template(
    output_path: str | Path,
    *,
    theme: Theme = DEFAULT_THEME,
    header_label: str = "CampusPulse ERP — Business Proposal",
    footer_label: str = "SYNTHETIC DATA — FOR DEMONSTRATION ONLY",
) -> Path:
    """Create a reusable US Letter DOCX template with configured styles and chrome."""
    out = Path(output_path)
    out.parent.mkdir(parents=True, exist_ok=True)

    doc = Document()

    # Core document metadata
    doc.core_properties.author = "Northstar EduSystems (Synthetic)"
    doc.core_properties.subject = "Reusable Business Proposal Template"
    doc.core_properties.title = header_label
    doc.core_properties.comments = "Generated with python-docx using synthetic template tokens."

    # Page setup: US Letter, generous clean margins
    section = doc.sections[0]
    section.page_width = DocxInches(8.5)
    section.page_height = DocxInches(11.0)
    section.left_margin = DocxInches(0.70)
    section.right_margin = DocxInches(0.70)
    section.top_margin = DocxInches(0.68)
    section.bottom_margin = DocxInches(0.65)
    section.header_distance = DocxInches(0.32)
    section.footer_distance = DocxInches(0.32)
    section.different_first_page_header_footer = True

    # Normal body style
    normal = doc.styles["Normal"]
    normal.font.name = theme.font_family
    normal.font.size = DocxPt(10)
    normal.font.color.rgb = _docx_rgb(theme.ink_hex)
    normal.paragraph_format.space_before = DocxPt(0)
    normal.paragraph_format.space_after = DocxPt(5)
    normal.paragraph_format.line_spacing = 1.15

    # Heading 1 — major section headings
    h1 = doc.styles["Heading 1"]
    h1.font.name = theme.font_family
    h1.font.size = DocxPt(16.5)
    h1.font.bold = True
    h1.font.color.rgb = _docx_rgb(theme.primary_hex)
    h1.paragraph_format.space_before = DocxPt(12)
    h1.paragraph_format.space_after = DocxPt(6)
    h1.paragraph_format.keep_with_next = True

    # Heading 2 — sub-sections
    h2 = doc.styles["Heading 2"]
    h2.font.name = theme.font_family
    h2.font.size = DocxPt(12.5)
    h2.font.bold = True
    h2.font.color.rgb = _docx_rgb(theme.primary_hex)
    h2.paragraph_format.space_before = DocxPt(10)
    h2.paragraph_format.space_after = DocxPt(4)
    h2.paragraph_format.keep_with_next = True

    # Heading 3 — card / mini headings
    h3 = doc.styles["Heading 3"]
    h3.font.name = theme.font_family
    h3.font.size = DocxPt(10.5)
    h3.font.bold = True
    h3.font.color.rgb = _docx_rgb(theme.accent_hex)
    h3.paragraph_format.space_before = DocxPt(6)
    h3.paragraph_format.space_after = DocxPt(2)
    h3.paragraph_format.keep_with_next = True

    # Running header (pages 2+)
    header = section.header
    hp = header.paragraphs[0]
    hp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    hp.paragraph_format.space_after = DocxPt(4)
    hr = hp.add_run(header_label)
    hr.font.name = theme.font_family
    hr.font.size = DocxPt(8.5)
    hr.font.color.rgb = _docx_rgb(theme.muted_hex)
    set_paragraph_bottom_border(hp, theme.border_hex, size_eighths_pt=6)

    # Running footer (pages 2+) with real Word PAGE / NUMPAGES fields
    footer = section.footer
    fp = footer.paragraphs[0]
    fp.paragraph_format.space_before = DocxPt(4)
    ppr = fp._p.get_or_add_pPr()
    ppr.append(
        parse_xml(
            f'<w:pBdr {nsdecls("w")}>'
            f'  <w:top w:val="single" w:sz="6" w:space="4" w:color="{theme.border_hex}"/>'
            f"</w:pBdr>"
        )
    )
    # Right-aligned tab stop at printable width (7.10"), clearing Word's default center/right tabs
    tabs = parse_xml(
        f'<w:tabs {nsdecls("w")}>'
        '  <w:tab w:val="clear" w:pos="4680"/>'
        '  <w:tab w:val="clear" w:pos="9360"/>'
        '  <w:tab w:val="right" w:pos="10224"/>'
        "</w:tabs>"
    )
    ppr.append(tabs)

    r_left = fp.add_run(f"{footer_label}\tPage ")
    r_left.font.name = theme.font_family
    r_left.font.size = DocxPt(8)
    r_left.font.color.rgb = _docx_rgb(theme.muted_hex)

    r_pg = fp.add_run()
    r_pg.font.name = theme.font_family
    r_pg.font.size = DocxPt(8)
    r_pg.font.color.rgb = _docx_rgb(theme.muted_hex)
    _append_field(r_pg, "PAGE")

    r_of = fp.add_run(" of ")
    r_of.font.name = theme.font_family
    r_of.font.size = DocxPt(8)
    r_of.font.color.rgb = _docx_rgb(theme.muted_hex)

    r_tot = fp.add_run()
    r_tot.font.name = theme.font_family
    r_tot.font.size = DocxPt(8)
    r_tot.font.color.rgb = _docx_rgb(theme.muted_hex)
    _append_field(r_tot, "NUMPAGES")

    # Clean first-page footer only (no cluttering header on cover)
    first_footer = section.first_page_footer.paragraphs[0]
    first_footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
    rf = first_footer.add_run(footer_label)
    rf.font.name = theme.font_family
    rf.font.size = DocxPt(8)
    rf.font.color.rgb = _docx_rgb(theme.muted_hex)

    doc.save(str(out))
    return out


def create_pptx_template(
    output_path: str | Path,
    *,
    theme: Theme = DEFAULT_THEME,
    title: str = "CampusPulse ERP — Pitch Template",
) -> Path:
    """Create a reusable widescreen 16:9 PPTX starter template."""
    out = Path(output_path)
    out.parent.mkdir(parents=True, exist_ok=True)

    prs = Presentation()
    prs.slide_width = PptxInches(13.333)
    prs.slide_height = PptxInches(7.5)

    prs.core_properties.author = "Northstar EduSystems (Synthetic)"
    prs.core_properties.subject = "Reusable 16:9 Executive Pitch Deck Template"
    prs.core_properties.title = title
    prs.core_properties.comments = "Generated with python-pptx using synthetic template tokens."

    # Store theme white canvas on default blank layout background
    blank = prs.slide_layouts[6]
    bg = blank.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = _pptx_rgb(theme.white_hex)

    prs.save(str(out))
    return out

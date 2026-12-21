"""Hardened zero-dependency OOXML (.xlsx) reader and writer for CAP-DOCUMENT-INTELLIGENCE-001.

Supported subset:
- Minimal OOXML (.xlsx) ZIP workbooks containing inlineStr, shared string (s),
  boolean (b), numeric (n / untyped numeric), and empty cells.
- Explicitly rejects formulas (<f>), formula string results (t="str"), error cells
  (t="e"), date cells (t="d"), unknown cell types, non-finite floats, invalid XML 1.0
  control characters, and legacy binary/macro formats (.xls, .xlsb, .xlsm).

Security controls:
- Zip bomb / decompression bomb limits (entry count, per-entry bytes, total actual bytes, ratio)
- Zip Slip / path traversal rejection for archive member names
- Encoding-aware DTD/ENTITY rejection (UTF-8, UTF-16LE/BE, UTF-32LE/BE, ASCII, Latin-1)
- Bounded worksheet allocations (rows, columns, and dense cell-matrix product)
- Formula-injection neutralization for untrusted text cells (=, +, -, @, \\t, \\r)
- Strict attribute/text XML escaping and allow-listed schema extraction
"""

from __future__ import annotations

import codecs
import io
import math
import posixpath
import re
import zipfile
from dataclasses import dataclass
from pathlib import Path
from typing import Any
from xml.etree import ElementTree as ET
from xml.sax.saxutils import escape as xml_escape

NS_MAIN = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
NS_REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
NS_PKG_REL = "http://schemas.openxmlformats.org/package/2006/relationships"
ET.register_namespace("", NS_MAIN)

FORMULA_PREFIXES = ("=", "+", "-", "@", "\t", "\r")
_BAD_XML_DECL_TEXT = re.compile(r"<!(?:DOCTYPE|ENTITY)\b", re.IGNORECASE)
_XML_DECL_ENC_RE = re.compile(r'<\?xml[^>]*encoding=["\']([^"\']+)["\']', re.IGNORECASE)
_INVALID_XML10_CHARS = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f]")
_INVALID_SHEET_NAME_CHARS = re.compile(r"[\\/*?:\[\]]")
_ALLOWED_CELL_TYPES = {"", "n", "inlineStr", "s", "b"}
# Built-in Excel date/time number format IDs (ECMA-376 §18.8.30)
_BUILTIN_DATE_NUM_FMT_IDS = set(range(14, 23)) | {27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 45, 46, 47, 50, 51, 52, 53, 54, 55, 56, 57, 58}
_DATE_FORMAT_TOKEN_RE = re.compile(r"[ymdhsa]", re.IGNORECASE)
_SUPPORTED_XML_ENCODINGS = {
    "utf-8",
    "utf8",
    "utf-8-sig",
    "utf-16",
    "utf-16le",
    "utf-16be",
    "utf-16-le",
    "utf-16-be",
    "utf-32",
    "utf-32le",
    "utf-32be",
    "utf-32-le",
    "utf-32-be",
    "ascii",
    "us-ascii",
    "iso-8859-1",
    "latin-1",
    "latin1",
}


class OoxmlSecurityError(ValueError):
    """Raised when an .xlsx archive violates configured security or format boundaries."""


@dataclass(frozen=True)
class OoxmlLimits:
    max_entries: int = 128
    max_entry_uncompressed_bytes: int = 10 * 1024 * 1024  # 10 MiB
    max_total_uncompressed_bytes: int = 32 * 1024 * 1024  # 32 MiB
    max_compression_ratio: float = 100.0
    max_rows_per_sheet: int = 50_000
    max_cols_per_sheet: int = 256
    max_cells_per_sheet: int = 100_000
    max_sheets: int = 32


def sanitize_formula_text(value: str) -> str:
    """Neutralize spreadsheet formula injection in untrusted string values."""
    if value and value[0] in FORMULA_PREFIXES:
        return "'" + value
    return value


def _escape_xml_text(value: str) -> str:
    if _INVALID_XML10_CHARS.search(value):
        raise OoxmlSecurityError("Text contains illegal XML 1.0 control characters")
    return xml_escape(value)


def _escape_xml_attr(value: str) -> str:
    if _INVALID_XML10_CHARS.search(value):
        raise OoxmlSecurityError("Attribute contains illegal XML 1.0 control characters")
    return xml_escape(value, {'"': "&quot;", "'": "&apos;"})


def _validate_sheet_name(name: str) -> None:
    if not name or len(name) > 31:
        raise OoxmlSecurityError(
            f"Sheet name must be 1..31 characters for Excel compatibility: {name!r}"
        )
    if _INVALID_SHEET_NAME_CHARS.search(name):
        raise OoxmlSecurityError(
            f"Sheet name contains characters forbidden by Excel: {name!r}"
        )


def _col_index_to_letters(index_zero_based: int) -> str:
    letters: list[str] = []
    n = index_zero_based + 1
    while n > 0:
        n, rem = divmod(n - 1, 26)
        letters.append(chr(65 + rem))
    return "".join(reversed(letters))


def _letters_to_col_index(letters: str) -> int:
    idx = 0
    for ch in letters.upper():
        if not ("A" <= ch <= "Z"):
            raise OoxmlSecurityError(f"Invalid column reference: {letters!r}")
        idx = idx * 26 + (ord(ch) - 64)
    return idx - 1


_CELL_REF_RE = re.compile(r"^([A-Z]+)(\d+)$", re.IGNORECASE)


def _parse_cell_ref(ref: str, limits: OoxmlLimits) -> tuple[int, int]:
    match = _CELL_REF_RE.match(ref.strip())
    if not match:
        raise OoxmlSecurityError(f"Invalid cell reference: {ref!r}")
    col_idx = _letters_to_col_index(match.group(1))
    row_idx = int(match.group(2)) - 1
    if col_idx < 0 or col_idx >= limits.max_cols_per_sheet:
        raise OoxmlSecurityError(
            f"Column index {col_idx} exceeds limit {limits.max_cols_per_sheet}"
        )
    if row_idx < 0 or row_idx >= limits.max_rows_per_sheet:
        raise OoxmlSecurityError(
            f"Row index {row_idx} exceeds limit {limits.max_rows_per_sheet}"
        )
    return row_idx, col_idx


def _validate_member_name(name: str) -> str:
    if "\x00" in name or name.startswith("/") or name.startswith("\\") or ":" in name:
        raise OoxmlSecurityError(f"Unsafe archive member path: {name!r}")
    normalized = posixpath.normpath(name.replace("\\", "/"))
    if normalized in ("", ".", "..") or normalized.startswith("../"):
        raise OoxmlSecurityError(f"Path traversal detected in archive member: {name!r}")
    return normalized


def _detect_xml_encoding(raw_bytes: bytes) -> str:
    if raw_bytes.startswith(codecs.BOM_UTF32_LE):
        return "utf-32-le"
    if raw_bytes.startswith(codecs.BOM_UTF32_BE):
        return "utf-32-be"
    if raw_bytes.startswith(codecs.BOM_UTF8):
        return "utf-8-sig"
    if raw_bytes.startswith(codecs.BOM_UTF16_LE):
        return "utf-16-le"
    if raw_bytes.startswith(codecs.BOM_UTF16_BE):
        return "utf-16-be"
    if raw_bytes.startswith(b"\x3c\x00\x00\x00"):
        return "utf-32-le"
    if raw_bytes.startswith(b"\x00\x00\x00\x3c"):
        return "utf-32-be"
    if raw_bytes.startswith(b"\x3c\x00\x3f\x00"):
        return "utf-16-le"
    if raw_bytes.startswith(b"\x00\x3c\x00\x3f"):
        return "utf-16-be"
    return "utf-8"


def _decode_xml_bytes(raw_bytes: bytes, source_name: str) -> str:
    enc = _detect_xml_encoding(raw_bytes)
    try:
        text = raw_bytes.decode(enc)
    except UnicodeDecodeError as exc:
        raise OoxmlSecurityError(
            f"Unsupported or invalid XML encoding ({enc}) in {source_name!r}: {exc}"
        ) from exc

    decl_match = _XML_DECL_ENC_RE.match(text.lstrip("\ufeff \t\r\n"))
    if decl_match:
        declared = decl_match.group(1).strip().lower()
        if declared not in _SUPPORTED_XML_ENCODINGS:
            raise OoxmlSecurityError(
                f"Unsupported declared XML encoding {declared!r} in {source_name!r}"
            )
    return text


def _parse_xml_safely(raw_bytes: bytes, source_name: str) -> ET.Element:
    decoded = _decode_xml_bytes(raw_bytes, source_name)
    if _BAD_XML_DECL_TEXT.search(decoded):
        raise OoxmlSecurityError(f"DTD/ENTITY declaration rejected in {source_name!r}")
    if "\x00" in decoded:
        raise OoxmlSecurityError(f"NUL byte rejected in XML {source_name!r}")
    try:
        return ET.fromstring(decoded)
    except ET.ParseError as exc:
        raise OoxmlSecurityError(f"Malformed XML in {source_name!r}: {exc}") from exc


def _read_member_bytes(
    zf: zipfile.ZipFile,
    info: zipfile.ZipInfo,
    limits: OoxmlLimits,
    total_read_so_far: int,
) -> tuple[bytes, int]:
    if info.file_size > limits.max_entry_uncompressed_bytes:
        raise OoxmlSecurityError(
            f"Archive entry {info.filename!r} uncompressed size {info.file_size} "
            f"exceeds limit {limits.max_entry_uncompressed_bytes}"
        )
    if info.compress_size > 0:
        ratio = info.file_size / info.compress_size
        if ratio > limits.max_compression_ratio:
            raise OoxmlSecurityError(
                f"Archive entry {info.filename!r} compression ratio {ratio:.1f} "
                f"exceeds limit {limits.max_compression_ratio}"
            )
    remaining_total = limits.max_total_uncompressed_bytes - total_read_so_far
    cap = min(limits.max_entry_uncompressed_bytes, remaining_total)
    with zf.open(info, "r") as stream:
        data = stream.read(cap + 1)
    if len(data) > limits.max_entry_uncompressed_bytes:
        raise OoxmlSecurityError(
            f"Archive entry {info.filename!r} expanded beyond limit "
            f"{limits.max_entry_uncompressed_bytes}"
        )
    new_total = total_read_so_far + len(data)
    if new_total > limits.max_total_uncompressed_bytes:
        raise OoxmlSecurityError(
            f"Total expanded archive size {new_total} exceeds limit "
            f"{limits.max_total_uncompressed_bytes}"
        )
    return data, new_total


def _format_cell_xml(ref: str, value: Any, *, sanitize_strings: bool) -> str:
    if value is None or value == "":
        return f'<c r="{ref}" t="inlineStr"><is><t></t></is></c>'
    if isinstance(value, bool):
        return f'<c r="{ref}" t="b"><v>{"1" if value else "0"}</v></c>'
    if isinstance(value, int):
        return f'<c r="{ref}" t="n"><v>{value}</v></c>'
    if isinstance(value, float):
        if not math.isfinite(value):
            raise OoxmlSecurityError(f"Non-finite numeric value rejected at {ref}: {value!r}")
        return f'<c r="{ref}" t="n"><v>{value}</v></c>'
    text = str(value)
    if sanitize_strings:
        text = sanitize_formula_text(text)
    escaped = _escape_xml_text(text)
    needs_preserve = (
        text != text.strip()
        or "\n" in text
        or "\r" in text
        or "\t" in text
        or "  " in text
    )
    preserve = ' xml:space="preserve"' if needs_preserve else ""
    return f'<c r="{ref}" t="inlineStr"><is><t{preserve}>{escaped}</t></is></c>'


def write_xlsx(
    output_path: str | Path,
    sheets: dict[str, list[list[Any]]],
    *,
    sanitize_strings: bool = True,
    limits: OoxmlLimits | None = None,
) -> Path:
    """Write a minimal valid Excel-compatible OOXML .xlsx workbook deterministically."""
    cfg = limits or OoxmlLimits()
    if len(sheets) == 0:
        raise ValueError("Workbook must contain at least one sheet")
    if len(sheets) > cfg.max_sheets:
        raise OoxmlSecurityError(f"Sheet count {len(sheets)} exceeds limit {cfg.max_sheets}")

    seen_names_ci: set[str] = set()
    for name in sheets:
        _validate_sheet_name(name)
        lowered = name.lower()
        if lowered in seen_names_ci:
            raise OoxmlSecurityError(f"Duplicate sheet name (case-insensitive): {name!r}")
        seen_names_ci.add(lowered)

    out = Path(output_path)
    out.parent.mkdir(parents=True, exist_ok=True)

    sheet_names = list(sheets.keys())
    buf = io.BytesIO()

    with zipfile.ZipFile(buf, mode="w", compression=zipfile.ZIP_DEFLATED) as zf:
        def _writestr(arcname: str, content: str) -> None:
            info = zipfile.ZipInfo(arcname, date_time=(2026, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            zf.writestr(info, content.encode("utf-8"))

        # [Content_Types].xml
        sheet_overrides = "".join(
            f'<Override PartName="/xl/worksheets/sheet{i}.xml" '
            'ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'
            for i in range(1, len(sheet_names) + 1)
        )
        content_types = (
            '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
            '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
            '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
            '<Default Extension="xml" ContentType="application/xml"/>'
            '<Override PartName="/xl/workbook.xml" '
            'ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'
            f"{sheet_overrides}"
            "</Types>"
        )
        _writestr("[Content_Types].xml", content_types)

        # _rels/.rels
        root_rels = (
            '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
            f'<Relationships xmlns="{NS_PKG_REL}">'
            f'<Relationship Id="rId1" Type="{NS_REL}/officeDocument" Target="xl/workbook.xml"/>'
            "</Relationships>"
        )
        _writestr("_rels/.rels", root_rels)

        # xl/workbook.xml
        sheet_tags = "".join(
            f'<sheet name="{_escape_xml_attr(name)}" sheetId="{i}" r:id="rId{i}"/>'
            for i, name in enumerate(sheet_names, start=1)
        )
        workbook_xml = (
            '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
            f'<workbook xmlns="{NS_MAIN}" xmlns:r="{NS_REL}">'
            f"<sheets>{sheet_tags}</sheets>"
            "</workbook>"
        )
        _writestr("xl/workbook.xml", workbook_xml)

        # xl/_rels/workbook.xml.rels
        wb_rels_items = "".join(
            f'<Relationship Id="rId{i}" Type="{NS_REL}/worksheet" Target="worksheets/sheet{i}.xml"/>'
            for i in range(1, len(sheet_names) + 1)
        )
        wb_rels = (
            '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
            f'<Relationships xmlns="{NS_PKG_REL}">{wb_rels_items}</Relationships>'
        )
        _writestr("xl/_rels/workbook.xml.rels", wb_rels)

        # xl/worksheets/sheetN.xml
        for i, name in enumerate(sheet_names, start=1):
            rows = sheets[name]
            if len(rows) > cfg.max_rows_per_sheet:
                raise OoxmlSecurityError(
                    f"Sheet {name!r} row count {len(rows)} exceeds limit {cfg.max_rows_per_sheet}"
                )
            total_cells = 0
            row_xml_parts: list[str] = []
            for r_idx, row in enumerate(rows, start=1):
                if len(row) > cfg.max_cols_per_sheet:
                    raise OoxmlSecurityError(
                        f"Sheet {name!r} col count {len(row)} exceeds limit {cfg.max_cols_per_sheet}"
                    )
                total_cells += len(row)
                if total_cells > cfg.max_cells_per_sheet:
                    raise OoxmlSecurityError(
                        f"Sheet {name!r} cell count exceeds limit {cfg.max_cells_per_sheet}"
                    )
                cells = "".join(
                    _format_cell_xml(
                        f"{_col_index_to_letters(c_idx)}{r_idx}",
                        val,
                        sanitize_strings=sanitize_strings,
                    )
                    for c_idx, val in enumerate(row)
                )
                row_xml_parts.append(f'<row r="{r_idx}">{cells}</row>')
            sheet_xml = (
                '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
                f'<worksheet xmlns="{NS_MAIN}">'
                f'<sheetData>{"".join(row_xml_parts)}</sheetData>'
                "</worksheet>"
            )
            _writestr(f"xl/worksheets/sheet{i}.xml", sheet_xml)

    out.write_bytes(buf.getvalue())
    return out


def read_xlsx(
    input_path: str | Path,
    *,
    limits: OoxmlLimits | None = None,
) -> dict[str, list[list[Any]]]:
    """Read an OOXML .xlsx workbook with strict zip, XML, cell-semantic, and dimension guards."""
    cfg = limits or OoxmlLimits()
    path = Path(input_path)
    if not path.is_file():
        raise FileNotFoundError(f"Workbook not found: {path}")
    if path.suffix.lower() != ".xlsx":
        raise OoxmlSecurityError(
            f"Unsupported spreadsheet format {path.suffix!r}; only '.xlsx' OOXML is supported"
        )

    try:
        zf_ctx = zipfile.ZipFile(path, mode="r")
    except zipfile.BadZipFile as exc:
        raise OoxmlSecurityError(f"Invalid .xlsx ZIP archive: {exc}") from exc

    with zf_ctx as zf:
        infos = zf.infolist()
        if len(infos) > cfg.max_entries:
            raise OoxmlSecurityError(
                f"Archive entry count {len(infos)} exceeds limit {cfg.max_entries}"
            )

        members: dict[str, zipfile.ZipInfo] = {}
        total_declared = 0
        for info in infos:
            safe_name = _validate_member_name(info.filename)
            total_declared += info.file_size
            if total_declared > cfg.max_total_uncompressed_bytes:
                raise OoxmlSecurityError(
                    f"Total uncompressed size {total_declared} exceeds limit "
                    f"{cfg.max_total_uncompressed_bytes}"
                )
            members[safe_name] = info

        if "xl/workbook.xml" not in members or "xl/_rels/workbook.xml.rels" not in members:
            raise OoxmlSecurityError("Missing required OOXML workbook parts")

        total_read = 0

        # Parse xl/styles.xml (optional) to detect date/time-formatted numeric cells
        date_style_indices: set[int] = set()
        if "xl/styles.xml" in members:
            styles_bytes, total_read = _read_member_bytes(
                zf, members["xl/styles.xml"], cfg, total_read
            )
            styles_root = _parse_xml_safely(styles_bytes, "xl/styles.xml")
            custom_date_fmt_ids: set[int] = set()
            num_fmts_elem = styles_root.find(f"{{{NS_MAIN}}}numFmts")
            if num_fmts_elem is not None:
                for nf in num_fmts_elem.findall(f"{{{NS_MAIN}}}numFmt"):
                    fmt_id_str = nf.attrib.get("numFmtId", "")
                    code = nf.attrib.get("formatCode", "")
                    # Strip quoted literals, escaped chars, and bracketed color/locale tokens
                    cleaned = re.sub(r'"[^"]*"|\\.|\[[^\]]*\]', "", code)
                    if fmt_id_str.isdigit() and _DATE_FORMAT_TOKEN_RE.search(cleaned):
                        custom_date_fmt_ids.add(int(fmt_id_str))
            cell_xfs_elem = styles_root.find(f"{{{NS_MAIN}}}cellXfs")
            if cell_xfs_elem is not None:
                for xf_idx, xf in enumerate(cell_xfs_elem.findall(f"{{{NS_MAIN}}}xf")):
                    nf_id_str = xf.attrib.get("numFmtId", "0")
                    if nf_id_str.isdigit():
                        nf_id = int(nf_id_str)
                        if nf_id in _BUILTIN_DATE_NUM_FMT_IDS or nf_id in custom_date_fmt_ids:
                            date_style_indices.add(xf_idx)

        # Shared strings (optional)
        shared_strings: list[str] = []
        if "xl/sharedStrings.xml" in members:
            ss_bytes, total_read = _read_member_bytes(
                zf, members["xl/sharedStrings.xml"], cfg, total_read
            )
            ss_root = _parse_xml_safely(ss_bytes, "xl/sharedStrings.xml")
            for si in ss_root.findall(f"{{{NS_MAIN}}}si"):
                texts = [t.text or "" for t in si.iter(f"{{{NS_MAIN}}}t")]
                shared_strings.append("".join(texts))

        rels_bytes, total_read = _read_member_bytes(
            zf, members["xl/_rels/workbook.xml.rels"], cfg, total_read
        )
        rels_root = _parse_xml_safely(rels_bytes, "xl/_rels/workbook.xml.rels")
        rid_to_target: dict[str, str] = {}
        for rel in rels_root.findall(f"{{{NS_PKG_REL}}}Relationship"):
            rid = rel.attrib.get("Id", "")
            target = rel.attrib.get("Target", "").lstrip("/")
            if rid and target:
                candidate = target if target.startswith("xl/") else f"xl/{target}"
                rid_to_target[rid] = _validate_member_name(candidate)

        wb_bytes, total_read = _read_member_bytes(
            zf, members["xl/workbook.xml"], cfg, total_read
        )
        wb_root = _parse_xml_safely(wb_bytes, "xl/workbook.xml")
        sheets_elem = wb_root.find(f"{{{NS_MAIN}}}sheets")
        if sheets_elem is None:
            raise OoxmlSecurityError("Workbook contains no <sheets> element")

        sheet_nodes = sheets_elem.findall(f"{{{NS_MAIN}}}sheet")
        if len(sheet_nodes) > cfg.max_sheets:
            raise OoxmlSecurityError(
                f"Sheet count {len(sheet_nodes)} exceeds limit {cfg.max_sheets}"
            )

        result: dict[str, list[list[Any]]] = {}
        for node in sheet_nodes:
            name = node.attrib.get("name", "")
            if name in result:
                raise OoxmlSecurityError(f"Duplicate sheet name in workbook: {name!r}")
            rid = node.attrib.get(f"{{{NS_REL}}}id", "")
            target = rid_to_target.get(rid)
            if not target or target not in members:
                raise OoxmlSecurityError(f"Missing worksheet target for sheet {name!r}")

            ws_bytes, total_read = _read_member_bytes(zf, members[target], cfg, total_read)
            ws_root = _parse_xml_safely(ws_bytes, target)
            sheet_data = ws_root.find(f"{{{NS_MAIN}}}sheetData")
            rows_out: list[list[Any]] = []
            if sheet_data is not None:
                row_map: dict[int, dict[int, Any]] = {}
                max_row = -1
                max_col = -1
                cell_count = 0
                for row_elem in sheet_data.findall(f"{{{NS_MAIN}}}row"):
                    for c_elem in row_elem.findall(f"{{{NS_MAIN}}}c"):
                        ref = c_elem.attrib.get("r", "")
                        if not ref:
                            raise OoxmlSecurityError(f"Cell missing required 'r' reference in {target!r}")
                        r_idx, c_idx = _parse_cell_ref(ref, cfg)
                        cell_count += 1
                        if cell_count > cfg.max_cells_per_sheet:
                            raise OoxmlSecurityError(
                                f"Worksheet {name!r} cell count exceeds limit {cfg.max_cells_per_sheet}"
                            )
                        if c_idx in row_map.get(r_idx, {}):
                            raise OoxmlSecurityError(
                                f"Duplicate cell reference {ref!r} in worksheet {name!r}"
                            )
                        if c_elem.find(f"{{{NS_MAIN}}}f") is not None:
                            raise OoxmlSecurityError(
                                f"Formula cell {ref!r} in worksheet {name!r} is unsupported"
                            )
                        cell_type = c_elem.attrib.get("t", "")
                        if cell_type not in _ALLOWED_CELL_TYPES:
                            raise OoxmlSecurityError(
                                f"Unsupported cell type {cell_type!r} at {ref!r} in worksheet {name!r}"
                            )
                        style_attr = c_elem.attrib.get("s", "")
                        if (
                            cell_type in ("", "n")
                            and style_attr.isdigit()
                            and int(style_attr) in date_style_indices
                        ):
                            raise OoxmlSecurityError(
                                f"Unsupported date-formatted cell at {ref!r} in worksheet {name!r}"
                            )
                        val: Any = ""
                        if cell_type == "inlineStr":
                            is_elem = c_elem.find(f"{{{NS_MAIN}}}is")
                            if is_elem is None:
                                raise OoxmlSecurityError(
                                    f"inlineStr cell {ref!r} missing <is> element in worksheet {name!r}"
                                )
                            val = "".join(t.text or "" for t in is_elem.iter(f"{{{NS_MAIN}}}t"))
                        elif cell_type == "s":
                            v_elem = c_elem.find(f"{{{NS_MAIN}}}v")
                            if v_elem is None or v_elem.text is None:
                                raise OoxmlSecurityError(
                                    f"Shared string cell {ref!r} missing index in worksheet {name!r}"
                                )
                            try:
                                idx = int(v_elem.text)
                            except ValueError as exc:
                                raise OoxmlSecurityError(
                                    f"Invalid shared string index {v_elem.text!r} at {ref!r}"
                                ) from exc
                            if idx < 0 or idx >= len(shared_strings):
                                raise OoxmlSecurityError(
                                    f"Shared string index {idx} out of range at {ref!r}"
                                )
                            val = shared_strings[idx]
                        elif cell_type == "b":
                            v_elem = c_elem.find(f"{{{NS_MAIN}}}v")
                            if v_elem is None or v_elem.text not in ("0", "1"):
                                raise OoxmlSecurityError(
                                    f"Invalid boolean cell value at {ref!r} in worksheet {name!r}"
                                )
                            val = v_elem.text == "1"
                        else:
                            # "" or "n" (numeric / empty)
                            v_elem = c_elem.find(f"{{{NS_MAIN}}}v")
                            if v_elem is not None and v_elem.text is not None:
                                raw = v_elem.text.strip()
                                if raw == "":
                                    val = ""
                                else:
                                    try:
                                        if raw.isdigit() or (raw.startswith("-") and raw[1:].isdigit()):
                                            val = int(raw)
                                        else:
                                            fval = float(raw)
                                            if not math.isfinite(fval):
                                                raise OoxmlSecurityError(
                                                    f"Non-finite numeric value {raw!r} at {ref!r}"
                                                )
                                            val = fval
                                    except ValueError as exc:
                                        raise OoxmlSecurityError(
                                            f"Invalid numeric value {raw!r} at {ref!r} in worksheet {name!r}"
                                        ) from exc
                        row_map.setdefault(r_idx, {})[c_idx] = val
                        if r_idx > max_row:
                            max_row = r_idx
                        if c_idx > max_col:
                            max_col = c_idx

                if max_row >= 0 and max_col >= 0:
                    dense_cells = (max_row + 1) * (max_col + 1)
                    if dense_cells > cfg.max_cells_per_sheet:
                        raise OoxmlSecurityError(
                            f"Worksheet {name!r} bounding matrix ({max_row + 1}x{max_col + 1}="
                            f"{dense_cells} cells) exceeds limit {cfg.max_cells_per_sheet}"
                        )
                    for r_idx in range(max_row + 1):
                        sparse = row_map.get(r_idx, {})
                        rows_out.append([sparse.get(c_idx, "") for c_idx in range(max_col + 1)])
            result[name] = rows_out
    return result

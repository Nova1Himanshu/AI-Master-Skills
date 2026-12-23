"""Shared executive visual theme tokens for DOCX, PPTX, and chart rendering.

Using a single token dictionary guarantees consistent branding, typography,
spacing, and color contrast across Word proposals, PowerPoint decks, and
embedded high-DPI chart images.
"""

from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True)
class Theme:
    name: str
    font_family: str
    # Hex strings without leading '#'
    primary_hex: str          # Deep slate navy — headings, cover, headers
    accent_hex: str           # Warm terracotta — focal bars, KPIs, rules
    secondary_hex: str        # Steel blue — secondary chart series, tags
    success_hex: str          # Forest teal — positive net benefit / targets
    ink_hex: str              # Charcoal — body text
    muted_hex: str            # Slate gray — captions, subtitles, footers
    surface_hex: str          # Pale cool gray — zebra rows, callout fill
    surface_warm_hex: str     # Soft warm tint — focal callout fill
    border_hex: str           # Subtle hairline rule
    white_hex: str            # Page/card background

    def rgb(self, hex_value: str) -> tuple[int, int, int]:
        h = hex_value.lstrip("#")
        return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))

    def css(self, hex_value: str) -> str:
        return "#" + hex_value.lstrip("#")


DEFAULT_THEME = Theme(
    name="northstar-executive",
    font_family="Calibri",
    primary_hex="1B365D",
    accent_hex="C05621",
    secondary_hex="2B6CB0",
    success_hex="1E6F5C",
    ink_hex="1F2937",
    muted_hex="5A6778",
    surface_hex="F2F5F9",
    surface_warm_hex="FDF4EE",
    border_hex="CBD5E1",
    white_hex="FFFFFF",
)

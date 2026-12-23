"""High-DPI chart renderer using Pillow (no matplotlib dependency required).

Draws clean, anti-aliased (2x supersampled + LANCZOS downsampled) PNG charts
styled from the shared Theme tokens for embedding in python-docx proposals.
PPTX decks use native editable OOXML charts via python-pptx + XlsxWriter.
"""

from __future__ import annotations

from io import BytesIO
from pathlib import Path
from typing import Sequence

from PIL import Image, ImageDraw, ImageFont

from theme import DEFAULT_THEME, Theme


def _load_font(size: int, *, bold: bool = False) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = (
        [
            r"C:\Windows\Fonts\calibrib.ttf",
            r"C:\Windows\Fonts\segoeuib.ttf",
            r"C:\Windows\Fonts\arialbd.ttf",
        ]
        if bold
        else [
            r"C:\Windows\Fonts\calibri.ttf",
            r"C:\Windows\Fonts\segoeui.ttf",
            r"C:\Windows\Fonts\arial.ttf",
        ]
    )
    for font_path in candidates:
        if Path(font_path).exists():
            return ImageFont.truetype(font_path, size=size)
    return ImageFont.load_default()


def _format_k(val: float) -> str:
    sign = "-" if val < 0 else ""
    av = abs(val)
    if av >= 1000:
        return f"{sign}${av / 1000:.1f}k" if (av % 1000) else f"{sign}${int(av // 1000)}k"
    return f"{sign}${av:,.0f}"


def _nice_bounds(min_val: float, max_val: float, ticks: int = 5) -> tuple[float, float, float]:
    span = max(max_val - min_val, 1.0)
    raw_step = span / ticks
    mag = 10 ** (len(str(int(abs(raw_step)))) - 1) if raw_step >= 1 else 1
    step = mag
    for mult in (1, 2, 2.5, 5, 10):
        if raw_step <= mult * mag:
            step = mult * mag
            break
    lo = 0.0 if min_val >= 0 else -((-min_val + step - 1e-9) // step) * step
    hi = ((max_val + step - 1e-9) // step) * step
    if hi <= max_val:
        hi += step
    return lo, hi, step


def render_grouped_bar_chart(
    title: str,
    subtitle: str,
    categories: Sequence[str],
    series: Sequence[tuple[str, Sequence[float], str]],
    *,
    theme: Theme = DEFAULT_THEME,
    width: int = 1860,
    height: int = 920,
) -> bytes:
    """Render a crisp 2x-supersampled grouped vertical bar chart as PNG bytes."""
    s = 2  # Supersampling scale for crisp anti-aliased lines and text
    w, h = width * s, height * s
    img = Image.new("RGB", (w, h), theme.rgb(theme.white_hex))
    draw = ImageDraw.Draw(img)

    # Outer subtle border
    draw.rectangle(
        [2 * s, 2 * s, w - 3 * s, h - 3 * s],
        outline=theme.rgb(theme.border_hex),
        width=2 * s,
    )

    # Top accent hairline
    draw.rectangle([2 * s, 2 * s, w - 3 * s, 10 * s], fill=theme.rgb(theme.primary_hex))

    f_title = _load_font(40 * s, bold=True)
    f_sub = _load_font(24 * s)
    f_axis = _load_font(22 * s)
    f_cat = _load_font(26 * s, bold=True)
    f_val = _load_font(22 * s, bold=True)
    f_leg = _load_font(24 * s)

    pad_l = 135 * s
    pad_r = 70 * s
    pad_t = 175 * s
    pad_b = 115 * s

    draw.text((60 * s, 32 * s), title, fill=theme.rgb(theme.primary_hex), font=f_title)
    draw.text((60 * s, 82 * s), subtitle, fill=theme.rgb(theme.muted_hex), font=f_sub)

    # Legend in top-right band
    lx = w - pad_r
    for label, _, color_hex in reversed(series):
        bbox = draw.textbbox((0, 0), label, font=f_leg)
        tw = bbox[2] - bbox[0]
        lx -= tw
        draw.text((lx, 125 * s), label, fill=theme.rgb(theme.ink_hex), font=f_leg)
        lx -= 32 * s
        draw.rectangle([lx, 130 * s, lx + 22 * s, 150 * s], fill=theme.rgb(color_hex))
        lx -= 40 * s

    plot_l, plot_t, plot_r, plot_b = pad_l, pad_t, w - pad_r, h - pad_b
    plot_w = plot_r - plot_l
    plot_h = plot_b - plot_t

    all_vals = [v for _, vals, _ in series for v in vals]
    lo, hi, step = _nice_bounds(min(0.0, min(all_vals)), max(all_vals) * 1.12, ticks=5)

    def y_px(val: float) -> float:
        return plot_b - ((val - lo) / (hi - lo)) * plot_h

    # Gridlines & Y-axis labels
    cur = lo
    while cur <= hi + 1e-6:
        yy = y_px(cur)
        is_zero = abs(cur) < 1e-6
        col = theme.rgb(theme.ink_hex) if is_zero else theme.rgb(theme.border_hex)
        draw.line([(plot_l, yy), (plot_r, yy)], fill=col, width=(3 if is_zero else 2) * s)
        lbl = _format_k(cur)
        bbox = draw.textbbox((0, 0), lbl, font=f_axis)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
        draw.text((plot_l - tw - 18 * s, yy - th / 2 - 4 * s), lbl, fill=theme.rgb(theme.muted_hex), font=f_axis)
        cur += step

    n_cats = len(categories)
    n_ser = len(series)
    group_w = plot_w / max(n_cats, 1)
    cluster_w = group_w * 0.62
    gap = 16 * s
    bar_w = (cluster_w - gap * (n_ser - 1)) / max(n_ser, 1)
    y_zero = y_px(0.0)

    for ci, cat in enumerate(categories):
        gx = plot_l + ci * group_w + (group_w - cluster_w) / 2
        for si, (_, vals, color_hex) in enumerate(series):
            val = vals[ci]
            bx0 = gx + si * (bar_w + gap)
            bx1 = bx0 + bar_w
            by = y_px(val)
            top_y, bot_y = (by, y_zero) if val >= 0 else (y_zero, by)
            draw.rectangle([bx0, top_y, bx1, bot_y], fill=theme.rgb(color_hex))

            vlbl = f"${val:,.0f}" if val >= 0 else f"-${abs(val):,.0f}"
            bbox = draw.textbbox((0, 0), vlbl, font=f_val)
            tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
            tx = bx0 + (bar_w - tw) / 2
            ty = (top_y - th - 12 * s) if val >= 0 else (bot_y + 8 * s)
            draw.text((tx, ty), vlbl, fill=theme.rgb(theme.ink_hex), font=f_val)

        # Category label
        bbox = draw.textbbox((0, 0), cat, font=f_cat)
        tw = bbox[2] - bbox[0]
        cx = plot_l + ci * group_w + (group_w - tw) / 2
        draw.text((cx, plot_b + 28 * s), cat, fill=theme.rgb(theme.primary_hex), font=f_cat)

    # Downsample to crisp target resolution
    final_img = img.resize((width, height), Image.Resampling.LANCZOS)
    buf = BytesIO()
    final_img.save(buf, format="PNG", dpi=(300, 300), optimize=True)
    return buf.getvalue()


def render_cashflow_line_chart(
    title: str,
    subtitle: str,
    categories: Sequence[str],
    values: Sequence[float],
    *,
    theme: Theme = DEFAULT_THEME,
    width: int = 1860,
    height: int = 860,
) -> bytes:
    """Render a crisp 2x-supersampled cumulative net benefit line & bar chart."""
    s = 2
    w, h = width * s, height * s
    img = Image.new("RGB", (w, h), theme.rgb(theme.white_hex))
    draw = ImageDraw.Draw(img)

    draw.rectangle(
        [2 * s, 2 * s, w - 3 * s, h - 3 * s],
        outline=theme.rgb(theme.border_hex),
        width=2 * s,
    )
    draw.rectangle([2 * s, 2 * s, w - 3 * s, 10 * s], fill=theme.rgb(theme.success_hex))

    f_title = _load_font(40 * s, bold=True)
    f_sub = _load_font(24 * s)
    f_axis = _load_font(22 * s)
    f_cat = _load_font(26 * s, bold=True)
    f_val = _load_font(24 * s, bold=True)

    pad_l, pad_r, pad_t, pad_b = 135 * s, 90 * s, 155 * s, 110 * s
    draw.text((60 * s, 32 * s), title, fill=theme.rgb(theme.primary_hex), font=f_title)
    draw.text((60 * s, 82 * s), subtitle, fill=theme.rgb(theme.muted_hex), font=f_sub)

    plot_l, plot_t, plot_r, plot_b = pad_l, pad_t, w - pad_r, h - pad_b
    plot_w, plot_h = plot_r - plot_l, plot_b - plot_t

    lo, hi, step = _nice_bounds(min(0.0, min(values) * 1.15), max(values) * 1.18, ticks=5)

    def y_px(val: float) -> float:
        return plot_b - ((val - lo) / (hi - lo)) * plot_h

    cur = lo
    while cur <= hi + 1e-6:
        yy = y_px(cur)
        is_zero = abs(cur) < 1e-6
        col = theme.rgb(theme.ink_hex) if is_zero else theme.rgb(theme.border_hex)
        draw.line([(plot_l, yy), (plot_r, yy)], fill=col, width=(3 if is_zero else 2) * s)
        lbl = _format_k(cur)
        bbox = draw.textbbox((0, 0), lbl, font=f_axis)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
        draw.text((plot_l - tw - 18 * s, yy - th / 2 - 4 * s), lbl, fill=theme.rgb(theme.muted_hex), font=f_axis)
        cur += step

    n = len(categories)
    step_x = plot_w / max(n, 1)
    y_zero = y_px(0.0)
    points: list[tuple[float, float]] = []

    for i, val in enumerate(values):
        px = plot_l + step_x * (i + 0.5)
        py = y_px(val)
        points.append((px, py))

        # Light bar backdrop for positive/negative clarity
        bw = step_x * 0.34
        bar_col = (214, 236, 229) if val >= 0 else (247, 223, 212)
        top_y, bot_y = (py, y_zero) if val >= 0 else (y_zero, py)
        draw.rectangle([px - bw / 2, top_y, px + bw / 2, bot_y], fill=bar_col)

    # Trend line
    for i in range(len(points) - 1):
        draw.line([points[i], points[i + 1]], fill=theme.rgb(theme.success_hex), width=6 * s)

    # Markers and data labels
    for i, (px, py) in enumerate(points):
        val = values[i]
        r = 11 * s
        dot_col = theme.rgb(theme.success_hex) if val >= 0 else theme.rgb(theme.accent_hex)
        draw.ellipse([px - r, py - r, px + r, py + r], fill=theme.rgb(theme.white_hex), outline=dot_col, width=5 * s)

        vlbl = f"${val:,.0f}" if val >= 0 else f"-${abs(val):,.0f}"
        bbox = draw.textbbox((0, 0), vlbl, font=f_val)
        tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
        ty = (py - r - th - 14 * s) if val >= 0 else (py + r + 10 * s)
        draw.text((px - tw / 2, ty), vlbl, fill=dot_col, font=f_val)

        cb = draw.textbbox((0, 0), categories[i], font=f_cat)
        cw = cb[2] - cb[0]
        draw.text((px - cw / 2, plot_b + 26 * s), categories[i], fill=theme.rgb(theme.primary_hex), font=f_cat)

    final_img = img.resize((width, height), Image.Resampling.LANCZOS)
    buf = BytesIO()
    final_img.save(buf, format="PNG", dpi=(300, 300), optimize=True)
    return buf.getvalue()

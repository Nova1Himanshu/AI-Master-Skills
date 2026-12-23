"""Render PDF pages to PNG files using pypdfium2 (offline, on D:)."""

from __future__ import annotations

import argparse
from pathlib import Path

import pypdfium2 as pdfium


def render_pdf(pdf_path: str | Path, out_dir: str | Path, *, scale: float = 1.6) -> list[Path]:
    src = Path(pdf_path)
    dest = Path(out_dir)
    dest.mkdir(parents=True, exist_ok=True)
    saved: list[Path] = []
    pdf = pdfium.PdfDocument(str(src))
    try:
        for i in range(len(pdf)):
            page = pdf[i]
            bitmap = page.render(scale=scale)
            pil_img = bitmap.to_pil()
            out_file = dest / f"page-{i + 1:02d}.png"
            pil_img.save(str(out_file), format="PNG", optimize=True)
            saved.append(out_file)
    finally:
        pdf.close()
    return saved


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("pdf")
    parser.add_argument("out_dir")
    parser.add_argument("--scale", type=float, default=1.6)
    args = parser.parse_args()
    pages = render_pdf(args.pdf, args.out_dir, scale=args.scale)
    print(f"Rendered {len(pages)} pages to {Path(args.out_dir).resolve()}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

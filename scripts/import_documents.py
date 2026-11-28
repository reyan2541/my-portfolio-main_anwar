"""Turn certificate scans into web-sized JPEGs for the Certificates section.

Usage:
    python scripts/import_documents.py <input> [<input> ...] [--prefix doc]

Each input may be a PDF (every page becomes one image) or an image file
(JPG/PNG/WEBP). Output goes to public/certificates/<prefix>-NN.jpg, numbered in
the order given; existing files with the same name are overwritten.

Afterwards, describe each image in lib/certificates.ts (title, issuer, year).
Images without an entry still show up, captioned "Document NN".

Requires PyMuPDF:  pip install pymupdf
"""

import argparse
import pathlib
import sys

import pymupdf

OUT = pathlib.Path(__file__).resolve().parent.parent / "public" / "certificates"
MAX_SIDE = 2000  # px; plenty for a full-screen viewer, small enough to load fast
QUALITY = 82


def save(pix: pymupdf.Pixmap, dest: pathlib.Path) -> None:
    if pix.alpha or pix.colorspace.n not in (1, 3):
        pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
        if pix.alpha:
            pix = pymupdf.Pixmap(pix, 0)
    # Halve until the longest side fits (shrink is fast and keeps quality).
    while max(pix.width, pix.height) > MAX_SIDE * 1.5:
        pix.shrink(1)
    pix.save(str(dest), jpg_quality=QUALITY)
    print(f"  {dest.name}  {pix.width}x{pix.height}  {dest.stat().st_size // 1024} KB")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("inputs", nargs="+")
    ap.add_argument("--prefix", default="doc")
    ap.add_argument("--start", type=int, default=1, help="first number to use")
    args = ap.parse_args()

    OUT.mkdir(parents=True, exist_ok=True)
    n = args.start
    for raw in args.inputs:
        src = pathlib.Path(raw)
        print(src.name)
        if src.suffix.lower() == ".pdf":
            with pymupdf.open(src) as pdf:
                for page in pdf:
                    # Scale so the longest side lands near MAX_SIDE.
                    zoom = MAX_SIDE / max(page.rect.width, page.rect.height)
                    pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom))
                    save(pix, OUT / f"{args.prefix}-{n:02d}.jpg")
                    n += 1
        else:
            save(pymupdf.Pixmap(str(src)), OUT / f"{args.prefix}-{n:02d}.jpg")
            n += 1
    print(f"Wrote {n - args.start} image(s) to {OUT}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

"""Apply Lorraine Beauté proof watermarks to HD stills."""
from __future__ import annotations
from pathlib import Path
from typing import List
from PIL import Image, ImageDraw, ImageFont, ImageEnhance

ROOT = Path(__file__).resolve().parent
HD = ROOT / "hd"
PREVIEW = ROOT / "preview"
PROOFS = ROOT.parent / "public" / "campaign" / "proofs"
PRODUCT = ROOT.parent / "public" / "campaign" / "product"

SMEAR_FOR_SHOP = [
    "anua-heartleaf-foam-smear.jpg",
    "anua-niacinamide-serum-smear.jpg",
    "isntree-watery-sun-gel-smear.jpg",
    "anua-collagen-retinol-cream-smear.jpg",
    "isntree-plum-peptide-smear.jpg",
]


def font(size: int):
    for name in (
        "C:/Windows/Fonts/georgia.ttf",
        "C:/Windows/Fonts/GARA.TTF",
        "C:/Windows/Fonts/times.ttf",
        "C:/Windows/Fonts/arial.ttf",
    ):
        p = Path(name)
        if p.exists():
            return ImageFont.truetype(str(p), size)
    return ImageFont.load_default()


def watermark(src: Path, dests: List[Path]) -> None:
    im = Image.open(src).convert("RGBA")
    overlay = Image.new("RGBA", im.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    w, h = im.size
    f_lg = font(max(28, w // 22))
    f_sm = font(max(18, w // 36))
    gold = (196, 162, 110, 110)
    white = (255, 255, 255, 70)

    phrases = [
        ((int(w * 0.06), int(h * 0.06)), "PROOF", f_sm, gold),
        ((int(w * 0.08), int(h * 0.42)), "HD ON LICENSE", f_lg, white),
        ((int(w * 0.1), int(h * 0.48)), "NOT FOR PRODUCTION", f_sm, gold),
        ((int(w * 0.62), int(h * 0.92)), "HD ON LICENSE", f_sm, gold),
    ]
    for (x, y), text, fnt, fill in phrases:
        draw.text((x, y), text, font=fnt, fill=fill)

    # diagonal repeats
    f_diag = font(max(22, w // 28))
    for i in range(-2, 6):
        draw.text(
            (int(w * 0.05) + i * 40, int(h * 0.18) + i * int(h * 0.14)),
            "LORRAINE BEAUTÉ  PROOF",
            font=f_diag,
            fill=(255, 255, 255, 38),
        )

    out = Image.alpha_composite(im, overlay).convert("RGB")
    out = ImageEnhance.Contrast(out).enhance(1.02)
    for dest in dests:
        dest.parent.mkdir(parents=True, exist_ok=True)
        out.save(dest, "JPEG", quality=88, optimize=True)


def main() -> None:
    PRODUCT.mkdir(parents=True, exist_ok=True)
    for src in sorted(HD.glob("*.jpg")):
        watermark(src, [PREVIEW / src.name, PROOFS / src.name])
        print("watermarked", src.name)
        if src.name in SMEAR_FOR_SHOP:
            Image.open(src).convert("RGB").save(
                PRODUCT / src.name, "JPEG", quality=92, optimize=True
            )
            print("shop still", src.name)


if __name__ == "__main__":
    main()

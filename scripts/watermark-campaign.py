"""Diagonal proof watermark — readable product, unusable as shop hero."""
from __future__ import annotations

import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
ASSETS = Path(
    r"C:\Users\ayand\.cursor\projects\c-Users-ayand-Documents-VILATECH-lorraine-beauty-store\assets"
)
HD = ROOT / "campaign-pack" / "hd"
PREVIEW = ROOT / "campaign-pack" / "preview"
PUBLIC = ROOT / "public" / "campaign" / "proofs"

FILES = [
    "anua-heartleaf-foam-hold.jpg",
    "anua-heartleaf-foam-smear.jpg",
    "anua-niacinamide-serum-hold.jpg",
    "anua-niacinamide-serum-smear.jpg",
    "isntree-watery-sun-gel-hold.jpg",
    "isntree-watery-sun-gel-smear.jpg",
    "romand-juicy-lasting-tint-hold.jpg",
    "romand-ufo-cushion-hold.jpg",
    "anua-collagen-retinol-cream-smear.jpg",
    "anua-glow-sunstick-hold.jpg",
    "anua-pdrn-mist-hold.jpg",
    "isntree-plum-peptide-smear.jpg",
]


def font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for name in ("arial.ttf", "segoeuib.ttf", "C:\\Windows\\Fonts\\arialbd.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def apply_watermark(src: Path) -> Image.Image:
    base = Image.open(src).convert("RGBA")
    w, h = base.size
    overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    f = font(max(28, int(w * 0.038)))
    text = "PROOF  ·  HD ON LICENSE"
    bbox = draw.textbbox((0, 0), text, font=f)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]

    # Sparse diagonal bands so the bottle/face stay readable
    step = int(h * 0.42)
    for i, y in enumerate(range(-h // 4, h + h // 2, step)):
        x = int(w * 0.08) if i % 2 == 0 else int(w * 0.22)
        draw.text((x, y), text, font=f, fill=(255, 255, 255, 0))

    # Rotated ribbon layer
    ribbon = Image.new("RGBA", (w * 2, h * 2), (0, 0, 0, 0))
    rdraw = ImageDraw.Draw(ribbon)
    rf = font(max(36, int(w * 0.048)))
    spacing = int(max(w, h) * 0.38)
    for i in range(-4, 8):
        rdraw.text(
            (80, 200 + i * spacing),
            "PROOF   /   HD ON LICENSE",
            font=rf,
            fill=(255, 248, 238, 168),
        )
        rdraw.text(
            (80, 248 + i * spacing),
            "LORRAINE BEAUTÉ  ·  NOT FOR PRODUCTION",
            font=font(max(18, int(w * 0.022))),
            fill=(184, 154, 106, 140),
        )
    ribbon = ribbon.rotate(-28, resample=Image.Resampling.BICUBIC, expand=False)
    rw, rh = ribbon.size
    overlay.alpha_composite(ribbon, ((w - rw) // 2, (h - rh) // 2))

    # Corner stamps — production would look cheap with these on
    stamp = font(max(16, int(w * 0.018)))
    draw = ImageDraw.Draw(overlay)
    pad = int(w * 0.035)
    draw.text((pad, pad), "PROOF", font=stamp, fill=(184, 154, 106, 210))
    sw = draw.textbbox((0, 0), "HD ON LICENSE", font=stamp)
    draw.text(
        (w - pad - (sw[2] - sw[0]), h - pad - (sw[3] - sw[1])),
        "HD ON LICENSE",
        font=stamp,
        fill=(184, 154, 106, 210),
    )
    _ = tw, th, math  # keep imports used
    return Image.alpha_composite(base, overlay).convert("RGB")


def main() -> None:
    HD.mkdir(parents=True, exist_ok=True)
    PREVIEW.mkdir(parents=True, exist_ok=True)
    PUBLIC.mkdir(parents=True, exist_ok=True)
    for name in FILES:
        src = ASSETS / name
        if not src.exists():
            raise SystemExit(f"missing {src}")
        hd_path = HD / name
        Image.open(src).convert("RGB").save(hd_path, quality=94, optimize=True)
        proof = apply_watermark(src)
        proof.save(PREVIEW / name, quality=88, optimize=True)
        proof.save(PUBLIC / name, quality=88, optimize=True)
        print(f"ok {name} {src.stat().st_size}")


if __name__ == "__main__":
    main()

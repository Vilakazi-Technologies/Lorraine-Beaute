from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

root = Path(__file__).resolve().parents[1]


def recut_mark() -> None:
    src_path = root / "public/brand/lorraine-mark.source.png"
    im = Image.open(src_path).convert("RGBA")
    a = np.array(im).astype(np.float32)
    r, g, b, alpha = a[:, :, 0], a[:, :, 1], a[:, :, 2], a[:, :, 3]
    lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
    mx = np.maximum(np.maximum(r, g), b)
    mn = np.minimum(np.minimum(r, g), b)
    sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1), 0)

    # Kill white / mint halo only. Keep all gold metal, including dark reflections.
    fringe = (
        ((lum > 205) & (sat < 0.28))
        | ((r > 225) & (g > 225) & (b > 210))
        | ((g > r + 8) & (g > 200) & (sat < 0.22))
        | ((alpha > 0) & (alpha < 230) & (lum > 190))
    )
    out = a.copy()
    out[:, :, 3] = np.where(fringe, 0, alpha)

    # Contract only the remaining low-alpha rim by 1px.
    mask = (out[:, :, 3] > 12).astype(np.uint8) * 255
    mask_img = Image.fromarray(mask, mode="L").filter(ImageFilter.MinFilter(3))
    mask_img = mask_img.filter(ImageFilter.GaussianBlur(0.45))
    m = np.array(mask_img).astype(np.float32) / 255.0
    final_a = out[:, :, 3] * np.where(m < 0.15, 0, np.clip(m * 1.08, 0, 1))
    final_a = np.where(final_a < 12, 0, np.clip(final_a, 0, 255))
    out[:, :, 3] = final_a

    trans = out[:, :, 3] < 8
    out[:, :, 0][trans] = 0
    out[:, :, 1][trans] = 0
    out[:, :, 2][trans] = 0
    out[:, :, 3][trans] = 0

    ys, xs = np.where(out[:, :, 3] > 16)
    pad = 4
    y0, y1 = max(0, int(ys.min()) - pad), min(out.shape[0], int(ys.max()) + pad + 1)
    x0, x1 = max(0, int(xs.min()) - pad), min(out.shape[1], int(xs.max()) + pad + 1)
    cropped = out[y0:y1, x0:x1].astype(np.uint8)
    result = Image.fromarray(cropped, "RGBA")
    dest = root / "public/brand/lorraine-mark.png"
    result.save(dest, optimize=True)
    pale_left = int(((0.2126 * cropped[:, :, 0] + 0.7152 * cropped[:, :, 1] + 0.0722 * cropped[:, :, 2] > 210) & (cropped[:, :, 3] > 0)).sum())
    print("mark saved", result.size, "opaque", int((cropped[:, :, 3] > 16).sum()), "pale leftover", pale_left)


def crop_about_hero() -> None:
    src = Image.open(root / "public/campaign/formula-cream-smear-stone.jpg").convert("RGB")
    target_w, target_h = 2400, 1100
    sw, sh = src.size
    scale = max(target_w / sw, target_h / sh)
    nw, nh = int(sw * scale), int(sh * scale)
    resized = src.resize((nw, nh), Image.Resampling.LANCZOS)
    left = (nw - target_w) // 2
    top = max(0, min(int((nh - target_h) * 0.42), nh - target_h))
    hero = resized.crop((left, top, left + target_w, top + target_h))
    hero.save(root / "public/campaign/about-hero.jpg", quality=90, optimize=True)
    print("hero saved", hero.size)


if __name__ == "__main__":
    recut_mark()
    crop_about_hero()

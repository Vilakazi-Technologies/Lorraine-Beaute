"""Cut white background from the gold Capricorn mark. Flood-fill from borders only
so specular highlights on the metal stay."""

from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image

src = Path(__file__).resolve().parents[1] / "public" / "brand" / "lorraine-logo.jpg"
dst = Path(__file__).resolve().parents[1] / "public" / "brand" / "lorraine-mark.png"

im = Image.open(src).convert("RGBA")
arr = np.array(im)
h, w = arr.shape[:2]
rgb = arr[:, :, :3].astype(np.int16)


def is_paper_white(r: int, g: int, b: int) -> bool:
    chroma = int(max(r, g, b) - min(r, g, b))
    if min(r, g, b) >= 238 and chroma <= 22:
        return True
    if r >= 248 and g >= 248 and b >= 246 and chroma <= 28:
        return True
    return False


visited = np.zeros((h, w), dtype=bool)
bg = np.zeros((h, w), dtype=bool)
q = deque()


def try_add(y: int, x: int) -> None:
    if x < 0 or y < 0 or x >= w or y >= h or visited[y, x]:
        return
    r, g, b = (int(v) for v in rgb[y, x])
    if not is_paper_white(r, g, b):
        return
    visited[y, x] = True
    bg[y, x] = True
    q.append((y, x))


for x in range(w):
    try_add(0, x)
    try_add(h - 1, x)
for y in range(h):
    try_add(y, 0)
    try_add(y, w - 1)

while q:
    y, x = q.popleft()
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            if dy or dx:
                try_add(y + dy, x + dx)

alpha = np.where(bg, 0, 255).astype(np.uint8)

mn = rgb.min(axis=2)
mx = rgb.max(axis=2)
chroma = mx - mn
soft = (alpha > 0) & (mn >= 220) & (chroma < 40)
alpha = alpha.astype(np.float32)
alpha[soft] = np.clip((255 - mn[soft]) / 35.0 * 255.0, 0, 255)
alpha = alpha.astype(np.uint8)

ys, xs = np.where(alpha > 8)
if len(ys) == 0:
    raise SystemExit("cutout failed — no opaque pixels")

pad = 2
y0, y1 = max(0, int(ys.min()) - pad), min(h, int(ys.max()) + 1 + pad)
x0, x1 = max(0, int(xs.min()) - pad), min(w, int(xs.max()) + 1 + pad)

out = arr.copy()
out[:, :, 3] = alpha
cropped = Image.fromarray(out[y0:y1, x0:x1])
cropped.save(dst, "PNG")
print(f"wrote {dst} {cropped.size} from {im.size} crop=({x0},{y0})-({x1},{y1})")
print(f"opaque ratio {float((alpha > 8).mean()):.3f}")

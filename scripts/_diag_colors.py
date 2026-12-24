from pathlib import Path
import numpy as np
from PIL import Image

orig = np.array(Image.open(".tmp-all-frames/f_0451.jpg").convert("RGB"))
empty = np.array(Image.open(".tmp-all-frames/f_0413.jpg").convert("RGB"))


def stats(name, rgb, ys, xs):
    pix = rgb[ys, xs]
    print(
        name,
        "n",
        len(pix),
        "mean",
        np.round(pix.mean(0), 1),
        "med",
        np.round(np.median(pix, 0), 1),
        "rg",
        round(float(np.median(pix[:, 0] - pix[:, 1])), 1),
        "rb",
        round(float(np.median(pix[:, 0] - pix[:, 2])), 1),
        "g/r",
        round(float(np.median(pix[:, 1] / np.maximum(pix[:, 0], 1))), 2),
    )


# Original bottle liquid in cart (center of amber body)
ys, xs = np.mgrid[680:780, 860:960]
stats("bottle_liquid_451", orig, ys.ravel(), xs.ravel())

# Gold mesh lower right of empty cart 413
e = empty[720:820, 820:1000]
r, g, b = e[:, :, 0].astype(int), e[:, :, 1].astype(int), e[:, :, 2].astype(int)
mesh = (r > 160) & (g > 120) & (b < 140) & ((r - b) > 40)
yy, xx = np.where(mesh)
stats("mesh_413", empty[720:820, 820:1000], yy, xx)

# Dark basket interior 413
dark = (e.mean(2) < 55) & (r < 80)
yy, xx = np.where(dark)
stats("dark_413", empty[720:820, 820:1000], yy, xx)

# Skin in cart_roi at frame 340
skin = np.array(Image.open(".tmp-all-frames/f_0340.jpg").convert("RGB"))
s = skin[640:820, 860:1040]
r, g, b = s[:, :, 0].astype(int), s[:, :, 1].astype(int), s[:, :, 2].astype(int)
skin_m = (r > 150) & (g > 90) & (b > 70) & ((r - b) > 30)
yy, xx = np.where(skin_m)
stats("skin_340", s, yy, xx)

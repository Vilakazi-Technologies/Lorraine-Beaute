"""Replace the gold jumper with Anua Niacinamide 10 TXA 4 (SKU 1QH6M7843L800).

Keep camera, billboard wall, cart path, and pedestrians. From the first jumper
frame the same official packshot sits on the right board, unsticks, flies, and
lands inside the gold cart. The original gold dropper is erased first and is
never stamped back.
"""

from __future__ import annotations

import shutil
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
PACKSHOT = ROOT / ".tmp-packshot" / "anua-niacinamide-official.jpg"
CUTOUT = ROOT / ".tmp-packshot" / "anua-niacinamide-cutout.png"
SRC = ROOT / ".tmp-all-frames"
OUT = ROOT / ".tmp-comp-frames"
DEBUG = ROOT / ".tmp-end-debug"

# Body keyframes (t seconds, cx, y_base, width) follow the original gold dropper.
KEYS = [
    (14.125, 1370, 612, 158),
    (14.750, 1362, 606, 156),
    (15.250, 1350, 602, 154),
    (15.375, 1320, 608, 148),
    (15.500, 1288, 595, 142),
    (15.625, 1252, 592, 136),
    (15.750, 1212, 598, 132),
    (15.875, 1170, 602, 126),
    (16.000, 1140, 606, 122),
    (16.125, 1092, 612, 120),
    (16.250, 1048, 622, 120),
    (16.375, 1008, 632, 120),
    (16.500, 978, 644, 122),
    (16.625, 948, 640, 122),
    (16.750, 910, 655, 124),
    (16.875, 892, 668, 124),
    (17.000, 884, 682, 128),
    (17.125, 888, 720, 132),
    (17.250, 898, 760, 136),
    (17.375, 906, 788, 140),
    (17.500, 908, 804, 144),
    (17.625, 908, 816, 146),
    (17.750, 908, 824, 148),
    (17.875, 908, 830, 148),
    (18.000, 908, 834, 150),
    (18.250, 908, 836, 150),
    (18.500, 908, 838, 150),
    (18.791, 908, 840, 150),
]

START_T = 14.125
TAKEOFF_T = 15.25
# Bottle is still in the air at 17.17s (frame 413). Basket landing starts later.
CART_T = 17.55
# Original amber first crosses the rim around 17.3s. Never punch the empty cart.
CART_ERASE_T = 17.28
FPS = 24
EARLY_IDX = 339  # bottle still on the board; stone pillar is clean
LATE_IDX = 451
GRILLE_Y = 100
SKU = "1QH6M7843L800"


def lerp(t: float) -> tuple[float, float, float]:
    if t <= KEYS[0][0]:
        return KEYS[0][1], KEYS[0][2], KEYS[0][3]
    if t >= KEYS[-1][0]:
        return KEYS[-1][1], KEYS[-1][2], KEYS[-1][3]
    for i in range(len(KEYS) - 1):
        t0, cx0, y0, w0 = KEYS[i]
        t1, cx1, y1, w1 = KEYS[i + 1]
        if t0 <= t <= t1:
            u = (t - t0) / (t1 - t0)
            if t >= 16.9:
                u = u * u * (3 - 2 * u)
            return cx0 + (cx1 - cx0) * u, y0 + (y1 - y0) * u, w0 + (w1 - w0) * u
    return KEYS[-1][1], KEYS[-1][2], KEYS[-1][3]


def velocity(t: float) -> tuple[float, float]:
    dt = 1 / FPS
    cx0, y0, _ = lerp(max(START_T, t - dt))
    cx1, y1, _ = lerp(t)
    return cx1 - cx0, y1 - y0


def dilate(mask: np.ndarray, k: int = 3) -> np.ndarray:
    kernel = np.ones((k, k), np.uint8)
    return cv2.dilate(mask.astype(np.uint8), kernel, iterations=1).astype(bool)


def erode(mask: np.ndarray, k: int = 3) -> np.ndarray:
    kernel = np.ones((k, k), np.uint8)
    return cv2.erode(mask.astype(np.uint8), kernel, iterations=1).astype(bool)


def close(mask: np.ndarray, k: int = 5) -> np.ndarray:
    kernel = np.ones((k, k), np.uint8)
    return cv2.morphologyEx(mask.astype(np.uint8), cv2.MORPH_CLOSE, kernel).astype(bool)


def amber_pixels(rgb: np.ndarray) -> np.ndarray:
    r = rgb[:, :, 0].astype(np.int16)
    g = rgb[:, :, 1].astype(np.int16)
    b = rgb[:, :, 2].astype(np.int16)
    return (r > 155) & ((r - b) > 110) & ((r - g) > 18) & (b < 140) & (g < 200)


def goldish_pixels(rgb: np.ndarray) -> np.ndarray:
    r = rgb[:, :, 0].astype(np.int16)
    g = rgb[:, :, 1].astype(np.int16)
    b = rgb[:, :, 2].astype(np.int16)
    amber = (r > 150) & ((r - b) > 70) & (b < 145) & (g < 210)
    yellow = (r > 160) & (g > 100) & (b < 120) & ((r - b) > 55)
    pink = (r > 165) & (r > g + 35) & (b > 95) & ((r - b) < 90)
    return (amber | yellow) & ~pink


def dropper_pixels(rgb: np.ndarray) -> np.ndarray:
    r = rgb[:, :, 0].astype(np.int16)
    g = rgb[:, :, 1].astype(np.int16)
    b = rgb[:, :, 2].astype(np.int16)
    mx = np.maximum(np.maximum(r, g), b)
    mn = np.minimum(np.minimum(r, g), b)
    return (r > 155) & (g > 148) & (b > 138) & ((r - b) < 55) & ((mx - mn) < 62)


def glass_stem(rgb: np.ndarray) -> np.ndarray:
    r = rgb[:, :, 0].astype(np.int16)
    g = rgb[:, :, 1].astype(np.int16)
    b = rgb[:, :, 2].astype(np.int16)
    mx = np.maximum(np.maximum(r, g), b)
    mn = np.minimum(np.minimum(r, g), b)
    return (mx > 130) & (mn > 90) & ((mx - mn) < 48) & ((r - b) < 40) & (r > 120) & (g > 115)


def soft_glass(rgb: np.ndarray) -> np.ndarray:
    """Shaded pipette bulb / glass sheen the strict white detector misses."""
    r = rgb[:, :, 0].astype(np.int16)
    g = rgb[:, :, 1].astype(np.int16)
    b = rgb[:, :, 2].astype(np.int16)
    mx = np.maximum(np.maximum(r, g), b)
    mn = np.minimum(np.minimum(r, g), b)
    return (mx > 150) & (mn > 105) & ((mx - mn) < 58) & (r > 125) & (g > 120) & ((r - b) < 52)


def white_pipette(rgb: np.ndarray) -> np.ndarray:
    r = rgb[:, :, 0].astype(np.int16)
    g = rgb[:, :, 1].astype(np.int16)
    b = rgb[:, :, 2].astype(np.int16)
    mx = np.maximum(np.maximum(r, g), b)
    mn = np.minimum(np.minimum(r, g), b)
    return (r > 198) & (g > 196) & (b > 192) & ((mx - mn) < 22)


def silver_cap(rgb: np.ndarray) -> np.ndarray:
    r = rgb[:, :, 0].astype(np.int16)
    g = rgb[:, :, 1].astype(np.int16)
    b = rgb[:, :, 2].astype(np.int16)
    mx = np.maximum(np.maximum(r, g), b)
    mn = np.minimum(np.minimum(r, g), b)
    return (r > 148) & (g > 138) & (b > 125) & ((mx - mn) < 42) & (mx < 248)


def strict_serum(rgb: np.ndarray) -> np.ndarray:
    r = rgb[:, :, 0].astype(np.int16)
    g = rgb[:, :, 1].astype(np.int16)
    b = rgb[:, :, 2].astype(np.int16)
    # g > 0.45*r drops the red lips poster (lips have almost no green).
    return (
        (r > 165)
        & (b < 115)
        & ((r - b) > 115)
        & ((r - g) > 12)
        & (g > 85)
        & (g < 215)
        & (g > 0.45 * r)
    )


def gold_liquid(rgb: np.ndarray) -> np.ndarray:
    """Original amber serum only — not red lips, not gold cart mesh."""
    r = rgb[:, :, 0].astype(np.int16)
    g = rgb[:, :, 1].astype(np.int16)
    b = rgb[:, :, 2].astype(np.int16)
    return (
        (r > 155)
        & (b < 125)
        & ((r - b) > 90)
        & ((r - g) > 8)
        & (g > 85)
        & (g < 210)
        & (g > 0.45 * r)
    )


def cream_pixels(rgb: np.ndarray) -> np.ndarray:
    r = rgb[:, :, 0].astype(np.int16)
    g = rgb[:, :, 1].astype(np.int16)
    b = rgb[:, :, 2].astype(np.int16)
    return (r > 205) & (g > 185) & (b > 145) & ((r - b) < 85) & ((r - g) < 45)


def is_stone(rgb: np.ndarray) -> np.ndarray:
    r = rgb[:, :, 0].astype(np.int16)
    g = rgb[:, :, 1].astype(np.int16)
    b = rgb[:, :, 2].astype(np.int16)
    beige = (
        (r > 115) & (r < 240) & (g > 105) & (g < 220) & (b > 85) & (b < 200)
        & ((r - b) < 85) & ((r - g) < 50)
    )
    cream = (r > 200) & (g > 180) & (b > 140) & ((r - g) < 45)
    return beige & ~cream


def is_sky(rgb: np.ndarray) -> np.ndarray:
    r = rgb[:, :, 0].astype(np.int16)
    g = rgb[:, :, 1].astype(np.int16)
    b = rgb[:, :, 2].astype(np.int16)
    mx = np.maximum(np.maximum(r, g), b)
    mn = np.minimum(np.minimum(r, g), b)
    return (b > 165) & (g > 155) & (r > 130) & (b + 8 >= r) & ((mx - mn) < 55)


def capsule_mask(h: int, w: int, cx: float, y0: float, y1: float, radius: float) -> np.ndarray:
    ys = np.arange(h)[:, None]
    xs = np.arange(w)[None, :]
    yy0, yy1 = min(y0, y1), max(y0, y1)
    on_seg = (ys >= yy0) & (ys <= yy1) & (np.abs(xs - cx) <= radius)
    d0 = (xs - cx) ** 2 + (ys - yy0) ** 2
    d1 = (xs - cx) ** 2 + (ys - yy1) ** 2
    return on_seg | (d0 <= radius**2) | (d1 <= radius**2)


def line_corridor(
    h: int, w: int, x0: float, y0: float, x1: float, y1: float, radius: float
) -> np.ndarray:
    """Pixels within `radius` of the segment (x0,y0)-(x1,y1)."""
    ys = np.arange(h)[:, None].astype(np.float32)
    xs = np.arange(w)[None, :].astype(np.float32)
    vx, vy = x1 - x0, y1 - y0
    length = float(np.hypot(vx, vy)) + 1e-6
    t = ((xs - x0) * vx + (ys - y0) * vy) / (length * length)
    t = np.clip(t, 0.0, 1.0)
    px = x0 + t * vx
    py = y0 + t * vy
    dist2 = (xs - px) ** 2 + (ys - py) ** 2
    return dist2 <= radius**2


def pipette_stretch(t: float) -> float:
    """Original pipette stays long through flight, then shortens in the cart."""
    if t < 14.40:
        return 0.0
    if t < 14.85:
        return float(np.clip((t - 14.40) / 0.45, 0.0, 1.0))
    if t < 16.85:
        return 1.0
    if t < 17.50:
        return float(np.clip(1.0 - (t - 16.85) / 0.65, 0.25, 1.0))
    return 0.25


def billboard_roi(h: int, w: int) -> np.ndarray:
    roi = np.zeros((h, w), dtype=bool)
    roi[8:730, 1155:1695] = True
    return roi


def cart_roi(h: int, w: int) -> np.ndarray:
    roi = np.zeros((h, w), dtype=bool)
    roi[618:910, 700:1105] = True
    return roi


def lips_poster(h: int, w: int) -> np.ndarray:
    roi = np.zeros((h, w), dtype=bool)
    roi[40:700, 360:1088] = True
    return roi


def cart_metal(rgb: np.ndarray) -> np.ndarray:
    r = rgb[:, :, 0].astype(np.int16)
    g = rgb[:, :, 1].astype(np.int16)
    b = rgb[:, :, 2].astype(np.int16)
    mx = np.maximum(np.maximum(r, g), b)
    mn = np.minimum(np.minimum(r, g), b)
    sat = np.where(mx == 0, 0, (mx - mn) / np.maximum(mx, 1))
    yellow = (
        (r > 125) & (g > 90) & (b < 165) & ((r - g) < 62) & (g > 0.48 * r)
        & (sat > 0.08) & (sat < 0.68)
    )
    red = (r > 145) & (g < 95) & (b < 90) & (r > g + 55)
    h, w = rgb.shape[:2]
    return (yellow | red) & cart_roi(h, w) & ~amber_pixels(rgb)


def gold_chroma(rgb: np.ndarray) -> np.ndarray:
    r = rgb[:, :, 0].astype(np.int16)
    g = rgb[:, :, 1].astype(np.int16)
    b = rgb[:, :, 2].astype(np.int16)
    return np.clip(((r + g) // 2) - b, 0, 255).astype(np.uint8)


def cart_frame_thick(rgb: np.ndarray) -> np.ndarray:
    """Handle, rim bar, chassis — not inner mesh, not the amber bottle."""
    metal = cart_metal(rgb)
    thick = erode(metal, 4)
    return dilate(thick, 5)


def bright_gold_metal(rgb: np.ndarray) -> np.ndarray:
    """Yellow gold wire / frame, not darker amber serum."""
    r = rgb[:, :, 0].astype(np.int16)
    g = rgb[:, :, 1].astype(np.int16)
    b = rgb[:, :, 2].astype(np.int16)
    return (
        (r > 175)
        & (g > 130)
        & (b < 120)
        & ((r - b) > 50)
        & ((r - g) < 70)
        & (g > 0.52 * r)
    )


def thin_gold_mesh(rgb: np.ndarray) -> np.ndarray:
    """Inner basket wires, including where they cross the original bottle."""
    h, w = rgb.shape[:2]
    chroma = gold_chroma(rgb)
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (11, 11))
    hat = cv2.morphologyEx(chroma, cv2.MORPH_TOPHAT, kernel)
    lines = hat > 20
    r = rgb[:, :, 0].astype(np.int16)
    g = rgb[:, :, 1].astype(np.int16)
    b = rgb[:, :, 2].astype(np.int16)
    goldish = (r > 140) & (g > 95) & (b < 160) & ((r - b) > 28) & (g > 0.40 * r)
    wires = lines & goldish & cart_roi(h, w) & ~cart_frame_thick(rgb)
    num, labels, stats, _ = cv2.connectedComponentsWithStats(
        wires.astype(np.uint8), 8
    )
    keep = np.zeros_like(wires)
    for i in range(1, num):
        area = int(stats[i, cv2.CC_STAT_AREA])
        ww = int(stats[i, cv2.CC_STAT_WIDTH])
        hh = int(stats[i, cv2.CC_STAT_HEIGHT])
        if area < 6 or area > 3800:
            continue
        if max(ww, hh) < 10:
            continue
        keep[labels == i] = True
    return dilate(keep, 1)


def detect_cart_wires(rgb: np.ndarray) -> np.ndarray:
    return thin_gold_mesh(rgb)


def cart_rim_y(rgb: np.ndarray) -> int:
    metal = cart_metal(rgb)
    metal[820:, :] = False
    ys = np.where(metal)[0]
    if len(ys) < 40:
        return 638
    return int(np.percentile(ys, 12))


def pipette_colors(rgb: np.ndarray) -> np.ndarray:
    return (
        white_pipette(rgb)
        | silver_cap(rgb)
        | glass_stem(rgb)
        | dropper_pixels(rgb)
        | soft_glass(rgb)
    )


def serum_colors(rgb: np.ndarray) -> np.ndarray:
    return gold_liquid(rgb) | strict_serum(rgb) | amber_pixels(rgb)


def cart_structure(rgb: np.ndarray) -> np.ndarray:
    """Gold frame and inner mesh only — never the solid amber bottle."""
    return cart_frame_thick(rgb) | thin_gold_mesh(rgb)


def bottle_amber_only(rgb: np.ndarray) -> np.ndarray:
    """Deep orange serum liquid — not yellow gold mesh, not skin."""
    r = rgb[:, :, 0].astype(np.int16)
    g = rgb[:, :, 1].astype(np.int16)
    b = rgb[:, :, 2].astype(np.int16)
    return (
        (r > 155)
        & (g > 55)
        & (g < 165)
        & (b < 75)
        & ((r - g) > 48)
        & ((r - b) > 115)
        & (g < 0.70 * r)
    )


def cart_resident_dropper(rgb: np.ndarray) -> np.ndarray:
    """Amber dropper currently in the basket — never empty dark interior."""
    h, w = rgb.shape[:2]
    structure = cart_structure(rgb) | bright_gold_metal(rgb)
    rim = cart_rim_y(rgb)
    ys = np.arange(h)[:, None]
    xs = np.arange(w)[None, :]
    zone = (
        cart_roi(h, w)
        & (ys >= rim - 2)
        & (ys < 880)
        & (xs >= 760)
        & (xs <= 1045)
        & ~structure
        & ~is_stone(rgb)
        & ~lips_poster(h, w)
    )
    amber = bottle_amber_only(rgb) & zone
    mask = close(amber, 5)
    mask = dilate(mask, 1) & zone
    num, labels, stats, _ = cv2.connectedComponentsWithStats(mask.astype(np.uint8), 8)
    keep = np.zeros_like(mask)
    for i in range(1, num):
        area = int(stats[i, cv2.CC_STAT_AREA])
        hh = int(stats[i, cv2.CC_STAT_HEIGHT])
        ww = int(stats[i, cv2.CC_STAT_WIDTH])
        if area < 2500 or hh < 55:
            continue
        if hh < ww * 0.55:
            continue
        keep[labels == i] = True
    return keep


def cart_dropper_mask(
    rgb: np.ndarray, cx: float, y_base: float, bw: float
) -> np.ndarray:
    """Original amber body inside the basket. Mesh and frame stay."""
    h, w = rgb.shape[:2]
    structure = cart_structure(rgb) | bright_gold_metal(rgb)
    rim = cart_rim_y(rgb)
    xs = np.arange(w)[None, :]
    ys = np.arange(h)[:, None]
    body = capsule_mask(
        h, w, cx, max(rim - 2.0, y_base - bw * 1.85), y_base + bw * 0.28, bw * 0.56
    )
    amber = bottle_amber_only(rgb) & body
    mask = close(amber, 5)
    mask = dilate(mask, 1)
    mask = mask & cart_roi(h, w)
    mask = mask & (ys >= rim - 2)
    mask = mask & (np.abs(xs - cx) < bw * 0.78)
    mask = mask & ~structure
    mask = mask & ~is_stone(rgb)
    mask = mask & ~lips_poster(h, w)
    return mask | cart_resident_dropper(rgb)


def empty_basket(rgb: np.ndarray, hole: np.ndarray, original: np.ndarray) -> np.ndarray:
    """Erase amber pixels in the basket with a solid dark fill. Mesh stays."""
    if not hole.any():
        return rgb
    work = rgb.copy()
    h, w = original.shape[:2]
    ys = np.arange(h)[:, None]
    structure = cart_structure(original)
    rim = cart_rim_y(original)
    mean = original.mean(axis=2)
    fill_hole = (
        hole
        & cart_roi(h, w)
        & (ys >= rim - 2)
        & ~structure
        & ~bright_gold_metal(original)
        & ~is_stone(original)
        & ~lips_poster(h, w)
    )
    if not fill_hole.any():
        return work
    src = (
        cart_roi(h, w)
        & (ys > rim + 12)
        & (mean < 70)
        & ~dilate(fill_hole, 10)
        & ~structure
    )
    if int(src.sum()) > 40:
        fill = np.median(original[src].reshape(-1, 3), axis=0)
    else:
        fill = np.array([38.0, 12.0, 4.0])
    work[fill_hole] = fill
    work[structure] = original[structure]
    return work


def dropper_color(rgb: np.ndarray) -> np.ndarray:
    return (
        amber_pixels(rgb)
        | strict_serum(rgb)
        | dropper_pixels(rgb)
        | white_pipette(rgb)
        | silver_cap(rgb)
        | glass_stem(rgb)
    )


def original_dropper_mask(
    rgb: np.ndarray,
    cx: float,
    y_base: float,
    bw: float,
    t: float,
    early: np.ndarray | None = None,
) -> np.ndarray:
    """Cover the original Lorraine dropper, including the stretching pipette.

    Must not swallow the gold swirl, the cream tube, cart mesh, or facade.
    """
    h, w = rgb.shape[:2]
    stretch = pipette_stretch(t)
    bw = float(bw)
    body = capsule_mask(h, w, cx, y_base - bw * 2.45, y_base + bw * 0.22, bw * 0.58)
    if t < TAKEOFF_T:
        body = body | capsule_mask(
            h, w, cx - bw * 0.12 * stretch, y_base - bw * 2.45, y_base + bw * 0.18, bw * 0.50
        )

    neck_y = y_base - bw * 0.70
    pip_top = 10.0 if stretch > 0.15 else max(92.0, y_base - bw * 3.15)
    pip_cx = cx - bw * (0.85 if t < TAKEOFF_T else 0.28) * stretch
    pip_rad = bw * (0.22 + 0.20 * stretch)
    pip = line_corridor(h, w, cx, neck_y, pip_cx, pip_top, pip_rad)
    pip = pip | capsule_mask(h, w, pip_cx, pip_top, neck_y, pip_rad * 0.85)
    pip = pip | capsule_mask(h, w, pip_cx, pip_top, pip_top + bw * 0.55, bw * (0.28 + 0.12 * stretch))

    geo = body | pip
    color = dropper_color(rgb)
    if t < TAKEOFF_T:
        neighborhood = dilate(geo, 9)
        mask = close(geo | (color & neighborhood), 5)
        # White/silver on the right board is the original pipette, never the tube.
        board_pip = (white_pipette(rgb) | silver_cap(rgb) | glass_stem(rgb) | dropper_pixels(rgb))
        board_pip = board_pip & billboard_roi(h, w) & ~cream_pixels(rgb)
        board_pip[:, 1525:] = False
        board_pip[700:, :] = False
        mask = mask | board_pip | dilate(board_pip, 3)
        # Orange serum of the dropper body, excluding the wide left swirl.
        serum = (strict_serum(rgb) | amber_pixels(rgb)) & billboard_roi(h, w)
        serum[:, : int(cx - bw * 1.15)] = False
        serum[:, 1525:] = False
        mask = mask | close(serum, 5)
        mask = dilate(mask, 3)
        mask[:, :1190] = False
        mask[:, 1510:] = False
        if t < 14.45:
            mask[:88, :] = False
        mask[725:, :] = False
        return mask

    # Flight / cart: tight capsule + pipette. Never swallow the gold cart or pillar.
    structure = cart_structure(rgb)
    ys = np.arange(h)[:, None]
    xs = np.arange(w)[None, :]
    right_board = billboard_roi(h, w)
    body = capsule_mask(
        h, w, cx, y_base - bw * 2.55, y_base + bw * 0.42, bw * 0.62
    )
    neck_y = y_base - bw * 0.72
    pip_len = bw * (2.55 + 1.85 * stretch)
    pip_top = max(24.0, neck_y - pip_len)
    pip_cx = cx - bw * (0.18 if t < 16.35 else 0.04) * stretch
    pip_rad = bw * (0.18 + 0.10 * stretch)
    pip_geo = line_corridor(h, w, cx, neck_y, pip_cx, pip_top, pip_rad)
    pip_geo = pip_geo | capsule_mask(h, w, pip_cx, pip_top, neck_y, pip_rad * 0.95)
    pip_geo = pip_geo | capsule_mask(
        h, w, pip_cx, pip_top, pip_top + bw * 0.55, bw * (0.26 + 0.10 * stretch)
    )

    gold = serum_colors(rgb)
    pip_strict = white_pipette(rgb) | silver_cap(rgb)
    pip_hits = (
        pip_strict
        & (np.abs(xs - cx) < bw * 1.15)
        & (ys < neck_y + 8)
        & (ys > 16)
        & ~cream_pixels(rgb)
    )
    if pip_hits.any():
        py, px = np.where(pip_hits)
        pip_cx = float(np.median(px))
        pip_top = min(pip_top, float(py.min()) - 10.0)
        pip_geo = pip_geo | line_corridor(
            h, w, cx, neck_y, pip_cx, pip_top, pip_rad * 1.15
        )
        pip_geo = pip_geo | capsule_mask(
            h, w, pip_cx, pip_top, pip_top + bw * 0.70, bw * 0.34
        )
        pip_geo = pip_geo | capsule_mask(
            h, w, pip_cx, pip_top, neck_y, pip_rad * 1.05
        )
    neighborhood = dilate(body | pip_geo, 8)

    color = (gold | pip_strict) & neighborhood
    mask = body | pip_geo | color

    if t < 16.55:
        trail = line_corridor(h, w, cx, y_base - bw * 0.9, 1368, 180, bw * 0.34)
        trail = (gold | pip_strict) & dilate(trail, 6)
        trail[:, 1500:] = False
        mask = mask | trail

    if early is not None:
        diff = np.mean(
            np.abs(rgb.astype(np.float32) - early.astype(np.float32)), axis=2
        )
        tight = dilate(body | pip_geo, 9)
        sub = (diff > 22) & tight & ~structure
        if t >= 16.05:
            sub = sub & ~right_board
        sub = sub & (np.abs(xs - cx) < bw * 1.05)
        sub = close(sub, 5)
        num, labels, stats, cents = cv2.connectedComponentsWithStats(
            sub.astype(np.uint8), 8
        )
        keep = np.zeros_like(sub)
        for i in range(1, num):
            area = int(stats[i, cv2.CC_STAT_AREA])
            ccx = float(cents[i][0])
            ccy = float(cents[i][1])
            if area < 30 or area > 18000:
                continue
            if abs(ccx - cx) > bw * 1.15:
                continue
            if ccy > y_base + bw * 0.45:
                continue
            keep[labels == i] = True
        mask = mask | keep

    if t < 16.05:
        near = np.abs(xs - cx) < bw * 1.85
        board_pip = pip_strict & right_board & near & ~cream_pixels(rgb)
        board_pip[:, 1525:] = False
        board_body = gold & right_board & near
        board_body[:, 1525:] = False
        mask = mask | board_pip | dilate(board_pip, 2) | board_body

    mask = close(mask, 5)
    mask = dilate(mask, 2)
    mask = mask & ~structure
    # Stone pillar is locked-off; only punch it where amber serum actually sits.
    # Re-add pipette geometry — glass on stone is the leftover ghost otherwise.
    mask = (mask & (~is_stone(rgb) | gold)) | pip_geo | (pip_strict & pip_geo)

    if t < CART_T:
        # Keep the empty basket intact until the original bottle actually
        # sits in it. Mesh drips must not be treated as serum.
        basket = cart_roi(h, w) & (ys >= cart_rim_y(rgb) - 4)
        mask = mask & ~basket
        if t >= CART_ERASE_T:
            bottle_in_basket = cart_resident_dropper(rgb)
            mask = mask | bottle_in_basket

    if t >= 15.92:
        swirl = right_board & ~dilate(body | pip_geo, 10)
        mask = mask & ~swirl
    left_poster = xs < 1088
    mask = mask & (~left_poster | body | pip_geo | gold)
    mask[:, :500] = False
    mask[:, 1580:] = False
    mask[:6, :] = False
    mask[910:, :] = False
    return mask


def order_quad(pts: np.ndarray) -> np.ndarray:
    pts = np.asarray(pts, dtype=np.float32).reshape(-1, 2)
    s = pts.sum(axis=1)
    d = np.diff(pts, axis=1).ravel()
    tl = pts[int(np.argmin(s))]
    br = pts[int(np.argmax(s))]
    tr = pts[int(np.argmin(d))]
    bl = pts[int(np.argmax(d))]
    return np.stack([tl, tr, br, bl]).astype(np.float32)


def board_quad(rgb: np.ndarray) -> np.ndarray | None:
    h, w = rgb.shape[:2]
    m = cream_pixels(rgb) | goldish_pixels(rgb)
    m[:, :1150] = False
    m[:8, :] = False
    m[740:, :] = False
    m[:, 1720:] = False
    m = close(m, 25)
    m = dilate(m, 7)
    cnts, _ = cv2.findContours(m.astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not cnts:
        return None
    cnt = max(cnts, key=cv2.contourArea)
    if cv2.contourArea(cnt) < 40000:
        return None
    peri = cv2.arcLength(cnt, True)
    approx = cv2.approxPolyDP(cnt, 0.02 * peri, True)
    if len(approx) == 4:
        box = approx.reshape(4, 2)
    else:
        box = cv2.boxPoints(cv2.minAreaRect(cnt))
    return order_quad(box)


def warp_empty_board(current: np.ndarray, late: np.ndarray) -> np.ndarray | None:
    src = board_quad(late)
    dst = board_quad(current)
    if src is None or dst is None:
        return None
    mat, _ = cv2.findHomography(src, dst, cv2.RANSAC, 4.0)
    if mat is None:
        return None
    h, w = current.shape[:2]
    return cv2.warpPerspective(late, mat, (w, h))


def plate_diff_mask(current: np.ndarray, warped: np.ndarray, cx: float, bw: float) -> np.ndarray:
    h, w = current.shape[:2]
    diff = np.mean(np.abs(current.astype(np.float32) - warped.astype(np.float32)), axis=2)
    mask = diff > 22
    mask = mask & billboard_roi(h, w)
    mean = current.mean(axis=2)
    mask = mask & (mean > 78)
    mask[:, :1190] = False
    mask[:, 1510:] = False
    mask[725:, :] = False
    # Keep blobs near the original bottle, drop compression noise.
    mask = close(mask, 7)
    num, labels, stats, cents = cv2.connectedComponentsWithStats(mask.astype(np.uint8), 8)
    keep = np.zeros_like(mask)
    for i in range(1, num):
        area = int(stats[i, cv2.CC_STAT_AREA])
        ccx = float(cents[i][0])
        if area < 80:
            continue
        if abs(ccx - cx) < bw * 2.8 or area > 2500:
            keep[labels == i] = True
    return keep


def fill_board_hole(rgb: np.ndarray, mask: np.ndarray, plate: np.ndarray | None = None) -> np.ndarray:
    """Paint the original dropper out with cream board / empty-board plate."""
    if not mask.any():
        return rgb
    h, w = rgb.shape[:2]
    roi = billboard_roi(h, w)
    r = rgb[:, :, 0].astype(np.int16)
    g = rgb[:, :, 1].astype(np.int16)
    b = rgb[:, :, 2].astype(np.int16)
    cream = cream_pixels(rgb)
    swirl = (amber_pixels(rgb) | goldish_pixels(rgb)) & ~mask
    mean = rgb.mean(axis=2)
    grille = (mean < 80) & (r < 100) & roi
    hole = mask & roi
    if not hole.any():
        return rgb
    work = rgb.copy()
    if plate is not None:
        use = hole & ~grille
        work[use] = plate[use]
        work[grille] = rgb[grille]
        work[swirl & roi & ~hole] = rgb[swirl & roi & ~hole]
        return work
    hole_cream = hole & ~grille
    source = cream & roi & ~dilate(mask, 3) & ~grille & ~swirl
    if source.any() and hole_cream.any():
        fill = np.median(rgb[source].reshape(-1, 3), axis=0)
        work[hole_cream] = fill
        far = hole_cream & ~(dilate(grille, 6) | (np.arange(h)[:, None] < 92))
        if far.any():
            bgr = cv2.inpaint(
                cv2.cvtColor(work, cv2.COLOR_RGB2BGR),
                far.astype(np.uint8) * 255,
                2,
                cv2.INPAINT_TELEA,
            )
            work = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
        work[~roi] = rgb[~roi]
        work[swirl & roi] = rgb[swirl & roi]
    if grille.any():
        work[grille] = rgb[grille]
    return work


def fill_facade_hole(
    dest: np.ndarray, hole: np.ndarray, source: np.ndarray | None = None
) -> np.ndarray:
    """Clone nearby stone/sky — never copy the original gold dropper back."""
    if not hole.any():
        return dest
    src = dest if source is None else source
    h, w = dest.shape[:2]
    work = dest.copy()
    yy, xx = np.where(hole)
    remaining = np.ones(len(yy), dtype=bool)
    dropperish = dropper_color(src) | strict_serum(src)
    good_src = (is_stone(src) | is_sky(src)) & ~hole & ~dropperish
    good_src[:, 1160:] = False
    for dx in (-40, -70, -100, -28, -130, -55, -160):
        if not remaining.any():
            break
        sx = np.clip(xx[remaining] + dx, 0, w - 1)
        sy = np.clip(yy[remaining], 0, h - 1)
        ok = good_src[sy, sx]
        idxs = np.where(remaining)[0][ok]
        work[yy[idxs], xx[idxs]] = src[sy[ok], sx[ok]]
        remaining[idxs] = False
    if remaining.any():
        leftover = np.zeros((h, w), dtype=bool)
        leftover[yy[remaining], xx[remaining]] = True
        nearby = dilate(leftover, 21) & good_src
        if nearby.any():
            fill = np.median(src[nearby].reshape(-1, 3), axis=0)
            work[leftover] = fill
        else:
            bgr = cv2.inpaint(
                cv2.cvtColor(work, cv2.COLOR_RGB2BGR),
                leftover.astype(np.uint8) * 255,
                2,
                cv2.INPAINT_TELEA,
            )
            work = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    return work


def snap_dropper(
    rgb: np.ndarray, cx: float, y_base: float, bw: float, t: float
) -> tuple[float, float, float]:
    """Nudge onto the real gold dropper body so erase and paste share one path.

    After mid-flight the gold cart matches serum colors — do not snap onto it.
    """
    if t < TAKEOFF_T or t >= 16.50:
        return cx, y_base, bw
    h, w = rgb.shape[:2]
    orange = serum_colors(rgb)
    x0 = int(np.clip(cx - bw * 2.8, 0, w - 1))
    x1 = int(np.clip(cx + bw * 2.8, 0, w))
    y0 = int(np.clip(y_base - bw * 5.4, 0, h - 1))
    y1 = int(np.clip(y_base + bw * 0.9, 0, h))
    use = np.zeros((h, w), dtype=bool)
    use[y0:y1, x0:x1] = orange[y0:y1, x0:x1]
    use = use & ~billboard_roi(h, w)
    use = use & ~cart_structure(rgb)
    use = use & ~cart_roi(h, w)
    use = close(use, 11)
    if int(use.sum()) < 220:
        return cx, y_base, bw
    num, labels, stats, cents = cv2.connectedComponentsWithStats(use.astype(np.uint8), 8)
    best = None
    best_score = 1e18
    for i in range(1, num):
        area = int(stats[i, cv2.CC_STAT_AREA])
        ww = int(stats[i, cv2.CC_STAT_WIDTH])
        hh = int(stats[i, cv2.CC_STAT_HEIGHT])
        if area < 350 or area > 48000:
            continue
        if hh < ww * 0.35:
            continue
        ccx = float(cents[i][0])
        yb = float(stats[i, cv2.CC_STAT_TOP] + hh)
        score = abs(ccx - cx) + 0.28 * abs(yb - y_base)
        if score < best_score:
            best_score = score
            best = (ccx, yb)
    if best is None:
        return cx, y_base, bw
    cx_s, yb_s = best
    if abs(cx_s - cx) < 110 and -220 <= (yb_s - y_base) <= 90:
        mix = 0.58
        cx = (1.0 - mix) * cx + mix * cx_s
        y_base = (1.0 - mix) * y_base + mix * yb_s
    return cx, y_base, bw


def fill_air_from_plate(
    current: np.ndarray,
    hole: np.ndarray,
    early: np.ndarray,
    late: np.ndarray,
    t: float,
) -> np.ndarray:
    """Copy locked-off pixels (lips, stone, sky). Never copy over the moving cart."""
    if not hole.any():
        return current
    work = current.copy()
    h, w = current.shape[:2]
    ys = np.arange(h)[:, None]
    rim = cart_rim_y(current)
    basket = cart_roi(h, w) & (ys >= rim - 8) & ~lips_poster(h, w)
    protect = (
        cart_structure(current)
        | billboard_roi(h, w)
        | basket
    )
    hole = hole & ~protect
    if not hole.any():
        return work
    work[hole] = early[hole]
    return work


def erase_original(
    rgb: np.ndarray,
    cx: float,
    y_base: float,
    bw: float,
    t: float,
    plate: np.ndarray | None,
    early: np.ndarray,
    late: np.ndarray,
) -> tuple[np.ndarray, np.ndarray]:
    """Erase the gold dropper. Returns (erased_frame, mask). Never copies it back."""
    mask = original_dropper_mask(rgb, cx, y_base, bw, t, early=early)
    if t < 16.05 and plate is not None:
        mask = mask | plate_diff_mask(rgb, plate, cx, bw)
    if not mask.any():
        return rgb.copy(), mask
    h, w = rgb.shape[:2]
    ys = np.arange(h)[:, None]
    roi = billboard_roi(h, w)
    mask = mask & ~cart_structure(rgb)
    erased = rgb.copy()
    board = mask & roi
    rim = cart_rim_y(rgb)
    basket_zone = cart_roi(h, w) & (ys >= rim - 2) & ~lips_poster(h, w)
    cart_drop = mask & basket_zone
    if t >= CART_ERASE_T:
        cart_drop = cart_drop | cart_dropper_mask(rgb, cx, y_base, bw)
    cart_drop = cart_drop & ~cart_structure(rgb) & ~bright_gold_metal(rgb)
    air = mask & ~roi & ~cart_drop & ~lips_poster(h, w)
    lips_hit = mask & lips_poster(h, w)
    if lips_hit.any():
        erased = fill_air_from_plate(erased, lips_hit, early, late, t)
    if board.any():
        erased = fill_board_hole(erased, board, plate=plate)
    if air.any():
        erased = fill_air_from_plate(erased, air, early, late, t)
    if cart_drop.any():
        erased = empty_basket(erased, cart_drop, rgb)
        mask = mask | cart_drop
    return erased, mask


def make_cutout() -> tuple[Image.Image, dict[str, int]]:
    im = np.array(Image.open(PACKSHOT).convert("RGB"))
    h, w = im.shape[:2]
    r, g, bch = im[:, :, 0], im[:, :, 1], im[:, :, 2]
    dist = np.abs(im.astype(np.int16) - 250).sum(axis=2)
    alpha = np.where(dist > 3, 255, 0).astype(np.uint8)
    alpha = cv2.morphologyEx(alpha, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    _n, labels, stats, _ = cv2.connectedComponentsWithStats(alpha, 8)
    idx = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
    alpha = np.where(labels == idx, 255, 0).astype(np.uint8)
    inv = 255 - alpha
    _n2, lab2, _st2, _ = cv2.connectedComponentsWithStats(inv, 8)
    bg_lab = lab2[0, 0]
    alpha[(lab2 != bg_lab) & (alpha == 0)] = 255
    pink = (r > 155) & (r > g + 28) & (r > bch + 18) & (g < 175)
    ys, xs = np.where(alpha > 0)
    pad = 8
    y0, y1 = max(0, int(ys.min()) - pad), min(h, int(ys.max()) + pad + 1)
    x0, x1 = max(0, int(xs.min()) - pad), min(w, int(xs.max()) + pad + 1)
    cut = Image.fromarray(np.dstack([im[y0:y1, x0:x1], alpha[y0:y1, x0:x1]]))
    a = cut.split()[3].filter(ImageFilter.GaussianBlur(0.4))
    cut.putalpha(a)
    CUTOUT.parent.mkdir(parents=True, exist_ok=True)
    cut.save(CUTOUT)
    pys, pxs = np.where(pink[y0:y1, x0:x1])
    meta = {
        "body_w": int(pxs.max() - pxs.min() + 1),
        "body_h": int(pys.max() - pys.min() + 1),
        "body_x0": int(pxs.min()),
        "body_y0": int(pys.min()),
        "body_y1": int(pys.max()),
        "full_w": cut.size[0],
        "full_h": cut.size[1],
    }
    print("cutout", cut.size, meta, "sku", SKU)
    return cut, meta


def grade_sprite(im: Image.Image) -> Image.Image:
    arr = np.array(im).astype(np.float32)
    rgb = arr[:, :, :3]
    rgb *= np.array([0.98, 0.93, 0.88], dtype=np.float32)
    rgb = np.clip(rgb, 0, 255)
    arr[:, :, :3] = rgb
    return Image.fromarray(arr.astype(np.uint8))


def motion_blur(im: Image.Image, vx: float, vy: float) -> Image.Image:
    length = float(np.hypot(vx, vy))
    if length < 16:
        return im
    k = int(np.clip(length * 0.12, 3, 5))
    if k % 2 == 0:
        k += 1
    arr = np.array(im)
    kernel = np.zeros((k, k), np.float32)
    angle = np.arctan2(vy, vx)
    cx = cy = k // 2
    for i in range(k):
        x = int(round(cx + (i - cx) * np.cos(angle)))
        y = int(round(cy + (i - cx) * np.sin(angle)))
        if 0 <= x < k and 0 <= y < k:
            kernel[y, x] = 1
    if kernel.sum() == 0:
        return im
    kernel /= kernel.sum()
    blurred = np.dstack([cv2.filter2D(arr[:, :, c], -1, kernel) for c in range(4)])
    return Image.fromarray(blurred)


def paste_rgba(canvas: Image.Image, sprite: Image.Image, px: int, py: int) -> None:
    cw, ch = canvas.size
    sw, sh = sprite.size
    dx0, dy0 = max(0, px), max(0, py)
    dx1, dy1 = min(cw, px + sw), min(ch, py + sh)
    if dx1 <= dx0 or dy1 <= dy0:
        return
    sx0, sy0 = dx0 - px, dy0 - py
    crop = sprite.crop((sx0, sy0, sx0 + (dx1 - dx0), sy0 + (dy1 - dy0)))
    canvas.alpha_composite(crop, (dx0, dy0))


def sprite_geom(
    meta: dict[str, int],
    cut: Image.Image,
    cx: float,
    y_base: float,
    bw: float,
    on_board: bool,
    settle: float,
) -> tuple[int, int, int, int]:
    target_body = bw * (0.96 + 0.04 * settle)
    scale = target_body / max(1, meta["body_w"])
    tw = max(1, int(cut.width * scale))
    th = max(1, int(cut.height * scale))
    body_y1 = meta["body_y1"] * (th / cut.height)
    py = int(y_base - body_y1)
    if on_board and py < GRILLE_Y:
        fit = (y_base - GRILLE_Y) / max(1.0, body_y1)
        scale *= max(0.55, min(1.0, fit))
        tw = max(1, int(cut.width * scale))
        th = max(1, int(cut.height * scale))
        body_y1 = meta["body_y1"] * (th / cut.height)
        py = int(y_base - body_y1)
        py = max(GRILLE_Y, py)
    px = int(cx - tw / 2)
    return px, py, tw, th


def paste_sku(
    base: Image.Image,
    cut: Image.Image,
    meta: dict[str, int],
    cx: float,
    y_base: float,
    bw: float,
    vx: float,
    vy: float,
    in_cart: bool,
    on_board: bool,
    settle: float = 0.0,
) -> tuple[Image.Image, np.ndarray]:
    px, py, tw, th = sprite_geom(meta, cut, cx, y_base, bw, on_board, settle)
    fitted = grade_sprite(cut.resize((tw, th), Image.Resampling.LANCZOS))
    if not in_cart and not on_board:
        fitted = motion_blur(fitted, vx, vy)
    canvas = base.convert("RGBA")
    occupancy = np.zeros(canvas.size[::-1], dtype=bool)
    if on_board:
        alpha = fitted.split()[3].filter(ImageFilter.GaussianBlur(4))
        sh = Image.new("RGBA", fitted.size, (48, 32, 14, 0))
        sh.putalpha(alpha.point(lambda v: int(v * 0.16)))
        paste_rgba(canvas, sh, px + 3, py + 5)
    elif not in_cart:
        alpha = fitted.split()[3].filter(ImageFilter.GaussianBlur(5))
        sh = Image.new("RGBA", fitted.size, (42, 28, 16, 0))
        sh.putalpha(alpha.point(lambda v: int(v * 0.20)))
        paste_rgba(canvas, sh, px + 4, py + 7)
    paste_rgba(canvas, fitted, px, py)
    a = np.array(fitted.split()[3])
    y0, x0 = max(0, py), max(0, px)
    y1, x1 = min(occupancy.shape[0], py + th), min(occupancy.shape[1], px + tw)
    sy0, sx0 = y0 - py, x0 - px
    occupancy[y0:y1, x0:x1] = a[sy0 : sy0 + (y1 - y0), sx0 : sx0 + (x1 - x0)] > 40
    return canvas, occupancy


def restore_cart_overfill(
    rgb_out: np.ndarray, occupancy: np.ndarray, original: np.ndarray
) -> np.ndarray:
    """Undo black basket fill that landed beside the SKU, not on the old bottle."""
    h, w = original.shape[:2]
    ys = np.arange(h)[:, None]
    rim = cart_rim_y(original)
    structure = cart_structure(original)
    bottle = bottle_amber_only(original) | white_pipette(original) | silver_cap(original)
    zone = cart_roi(h, w) & (ys >= rim - 2) & ~lips_poster(h, w)
    restore = zone & ~occupancy & ~bottle
    if not restore.any():
        out = rgb_out
    else:
        out = rgb_out.copy()
        out[restore] = original[restore]
        out[structure & ~occupancy] = original[structure & ~occupancy]
        rgb_out = out
    leftover = bottle & zone & ~occupancy & ~structure
    if not leftover.any():
        return rgb_out
    work = rgb_out.copy()
    mean = original.mean(axis=2)
    src = (
        zone
        & (mean < 70)
        & ~dilate(leftover, 8)
        & ~structure
        & ~occupancy
        & ~bottle
    )
    if int(src.sum()) > 40:
        fill = np.median(original[src].reshape(-1, 3), axis=0)
    else:
        fill = np.array([38.0, 12.0, 4.0])
    work[leftover] = fill
    work[structure & ~occupancy] = original[structure & ~occupancy]
    work[occupancy] = rgb_out[occupancy]
    return work


def tuck_behind_mesh(rgb: np.ndarray, occupancy: np.ndarray, original: np.ndarray) -> np.ndarray:
    """Gold basket wires over the lower body only. Label stays readable."""
    if not occupancy.any():
        return rgb
    wires = thin_gold_mesh(original)
    metal = bright_gold_metal(original)
    amber = amber_pixels(original) | strict_serum(original) | bottle_amber_only(original)
    rim = cart_rim_y(original)
    ys, xs = np.where(occupancy)
    y_lo, y_hi = int(ys.min()), int(ys.max())
    wordmark_cut = int(y_lo + 0.58 * (y_hi - y_lo))
    allow = occupancy.copy()
    allow[: max(rim, wordmark_cut), :] = False
    hit = allow & wires & metal & ~amber
    if not hit.any():
        return rgb
    out = rgb.copy()
    out[hit] = original[hit]
    return out


def hide_leftover(
    rgb_out: np.ndarray,
    occupancy: np.ndarray,
    original: np.ndarray,
    sku_rgb: np.ndarray,
    cx: float,
    y_base: float,
    bw: float,
    early: np.ndarray,
    late: np.ndarray,
    t: float,
) -> np.ndarray:
    """Cover leftover original dropper color. Color only — never punch the pillar."""
    h, w = original.shape[:2]
    ys = np.arange(h)[:, None]
    xs = np.arange(w)[None, :]
    orig = (
        serum_colors(original)
        | white_pipette(original)
        | silver_cap(original)
        | glass_stem(original)
        | dropper_pixels(original)
    )
    axis = np.abs(xs - cx) < bw * 0.95
    leftover = orig & ~dilate(occupancy, 2) & ~cart_structure(original)
    leftover[:, :500] = False
    leftover[:, 1550:] = False
    leftover = leftover & ~cream_pixels(original)
    leftover = leftover & axis
    leftover = leftover & (ys > 18) & (ys < y_base + bw * 0.50)
    # Glass pipette sits on the pillar — do not require ~is_stone on the axis.
    leftover = leftover & ((~is_stone(original)) | axis)
    pip_on_board = (
        white_pipette(original)
        | silver_cap(original)
        | glass_stem(original)
        | dropper_pixels(original)
    ) & axis
    if t >= 16.05:
        leftover = leftover & (~billboard_roi(h, w) | pip_on_board)
    rim = cart_rim_y(original)
    board = leftover & billboard_roi(h, w)
    basket_zone = (
        cart_roi(h, w)
        & (ys >= rim - 2)
        & ~is_stone(original)
        & ~lips_poster(h, w)
        & ~cart_structure(original)
        & ~bright_gold_metal(original)
    )
    basket = bottle_amber_only(original) & basket_zone & ~dilate(occupancy, 2)
    air = leftover & ~billboard_roi(h, w) & ~basket_zone
    if board.any() and t < 16.90:
        rgb_out = fill_board_hole(rgb_out, board, plate=None)
    if air.any():
        rgb_out = fill_air_from_plate(rgb_out, air, early, late, t)
    if t >= CART_ERASE_T and basket.any():
        rgb_out = empty_basket(rgb_out, basket, original)
    fringe = (
        bottle_amber_only(original)
        & dilate(occupancy, 20)
        & ~occupancy
        & ~cart_structure(original)
        & ~bright_gold_metal(original)
        & ~is_stone(original)
        & ~lips_poster(h, w)
    )
    if t >= CART_ERASE_T and fringe.any():
        rgb_out = empty_basket(rgb_out, fringe, original)
    rgb_out[occupancy] = sku_rgb[occupancy]
    return rgb_out


def process(sample: list[int] | None = None) -> None:
    cut, meta = make_cutout()
    OUT.mkdir(parents=True, exist_ok=True)
    DEBUG.mkdir(parents=True, exist_ok=True)
    early = np.array(Image.open(SRC / f"f_{EARLY_IDX:04d}.jpg").convert("RGB"))
    late = np.array(Image.open(SRC / f"f_{LATE_IDX:04d}.jpg").convert("RGB"))
    frames = sorted(SRC.glob("f_*.jpg"))
    n_done = 0
    for path in frames:
        idx = int(path.stem.split("_")[-1])
        t = (idx - 1) / FPS
        dest = OUT / path.name
        if sample is not None and idx not in sample and t + 1e-6 >= START_T:
            continue
        if t + 1e-6 < START_T:
            if sample is None:
                shutil.copy2(path, dest)
            continue
        rgb = np.array(Image.open(path).convert("RGB"))
        cx, y_base, bw = lerp(t)
        cx, y_base, bw = snap_dropper(rgb, cx, y_base, bw, t)
        bw = float(np.clip(bw, 118, 175))
        on_board = t < TAKEOFF_T
        in_cart = t >= CART_T
        if not on_board and t < CART_T:
            bw = float(np.clip(bw * 1.06, 118, 170))
        if in_cart:
            # Match original cart bottle width. Do not scale up to hide a
            # leftover dropper — that leftover is erased first.
            bw = float(np.clip(bw * 1.08, 126, 168))
        settle = float(np.clip((t - CART_T) / 0.55, 0, 1))
        settle = settle * settle * (3 - 2 * settle)
        vx, vy = velocity(t)
        place_y = y_base + (8.0 * settle if in_cart else 0.0)
        plate = warp_empty_board(rgb, late) if t < 16.85 else None
        erased, hole = erase_original(rgb, cx, y_base, bw, t, plate, early, late)
        composited, occupancy = paste_sku(
            Image.fromarray(erased),
            cut,
            meta,
            cx,
            place_y,
            bw,
            vx,
            vy,
            in_cart,
            on_board,
            settle,
        )
        rgb_out = np.array(composited.convert("RGB"))
        sku_rgb = rgb_out.copy()
        rgb_out = hide_leftover(
            rgb_out, occupancy, rgb, sku_rgb, cx, y_base, bw, early, late, t
        )
        rgb_out = restore_cart_overfill(rgb_out, occupancy, rgb)
        rgb_out[occupancy] = sku_rgb[occupancy]
        if in_cart:
            rgb_out = tuck_behind_mesh(rgb_out, occupancy, rgb)
        result = Image.fromarray(rgb_out)
        result.save(dest, quality=96)
        n_done += 1
        if idx % 12 == 0 or sample is not None:
            result.save(DEBUG / path.name, quality=90)
            if sample is not None:
                vis = rgb.copy()
                vis[hole] = (255, 40, 40)
                leftover = hole & ~erode(occupancy, 2) if occupancy.any() else hole
                vis[leftover] = (40, 255, 80)
                Image.fromarray(vis).save(DEBUG / f"mask{idx:04d}.jpg", quality=85)
                Image.fromarray(erased).save(DEBUG / f"erase{idx:04d}.jpg", quality=85)
            print(
                f"  {path.name} t={t:.3f} cx={cx:.0f} yb={y_base:.0f} "
                f"w={bw:.0f} board={on_board} cart={in_cart} occ={int(occupancy.sum())} "
                f"hole={int(hole.sum())} plate={plate is not None}"
            )
    print(f"composited {n_done} jumper frames sku={SKU}")


if __name__ == "__main__":
    import sys

    if len(sys.argv) > 1 and sys.argv[1] == "sample":
        process(
            sample=[340, 348, 356, 366, 376, 384, 396, 408, 413, 420, 432, 438, 445, 451]
        )
    else:
        process()

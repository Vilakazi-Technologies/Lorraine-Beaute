"""Splice live Black-woman opening onto Anua jumper frames. Do not use old opening."""

from __future__ import annotations

import shutil
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
LIVE = ROOT / "public" / "campaign" / "hd" / "house-film.mp4"
BACKUP = ROOT / ".tmp-live-check" / "house-film-open-black-v1.mp4"
COMP = ROOT / ".tmp-comp-frames"
OUT = ROOT / ".tmp-encode-frames"
JUMPER_START = 340  # 1-indexed composite frame
OPENING_FRAMES = 348  # live n=0..347; n=347 matches old f_0339


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    BACKUP.parent.mkdir(parents=True, exist_ok=True)
    if not BACKUP.exists():
        shutil.copy2(LIVE, BACKUP)
        print("backed up live film to", BACKUP)

    # Opening frames are extracted by ffmpeg into OUT as f_0001..f_0348.
    opening = sorted(OUT.glob("f_*.jpg"))
    opening = [p for p in opening if int(p.stem.split("_")[1]) <= OPENING_FRAMES]
    if len(opening) != OPENING_FRAMES:
        raise SystemExit(
            f"expected {OPENING_FRAMES} opening frames, found {len(opening)}"
        )
    first = Image.open(opening[0])
    print("opening first", opening[0].name, first.size)

    dest_idx = OPENING_FRAMES + 1
    n_jumper = 0
    for src_idx in range(JUMPER_START, 452):
        src = COMP / f"f_{src_idx:04d}.jpg"
        if not src.exists():
            raise SystemExit(f"missing jumper {src}")
        dest = OUT / f"f_{dest_idx:04d}.jpg"
        shutil.copy2(src, dest)
        dest_idx += 1
        n_jumper += 1
    total = OPENING_FRAMES + n_jumper
    print(f"spliced opening={OPENING_FRAMES} jumper={n_jumper} total={total}")
    last = OUT / f"f_{total:04d}.jpg"
    print("last", last.name, last.exists(), last.stat().st_size)


if __name__ == "__main__":
    main()

from pathlib import Path
from PIL import Image

out = Path(".tmp-end-debug")
for idx in [413, 420, 432, 438, 445, 451]:
    im = Image.open(f".tmp-comp-frames/f_{idx:04d}.jpg")
    im.crop((700, 560, 1105, 910)).save(out / f"cartcomp{idx:04d}.jpg", quality=93)
    er = Path(f".tmp-end-debug/erase{idx:04d}.jpg")
    if er.exists():
        Image.open(er).crop((700, 560, 1105, 910)).save(
            out / f"carterase{idx:04d}.jpg", quality=93
        )
print("ok")

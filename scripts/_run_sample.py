import importlib.util
from pathlib import Path

spec = importlib.util.spec_from_file_location(
    "comp", Path("scripts/composite-anua-jumper.py")
)
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)
mod.process(sample=[340, 376, 384, 413, 420, 432, 445, 451])

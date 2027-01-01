"""Import only known actual Godot viewport screenshots, preserving aspect ratio."""
from pathlib import Path
import sys
from PIL import Image, ImageOps

root = Path(__file__).resolve().parents[1]
src = Path(sys.argv[1]).resolve()
dest = root / "assets/projects/game-v2"
dest.mkdir(parents=True, exist_ok=True)
names = ["00-menu","A01","B01","C01","D01","D02","map","A04-wide","B05-tall"]
for name in names:
    image = Image.open(src / (name+".png")).convert("RGB")
    if image.size != (1280,720):
        raise SystemExit(f"Unexpected game viewport size: {name} {image.size}")
    image.save(dest / (name+".webp"),"WEBP",quality=89,method=6)
# Card and ribbon format: precise center crop from a real game viewport.
cover = Image.open(src/"A01.png").convert("RGB")
cover = ImageOps.fit(cover,(1080,720),method=Image.Resampling.LANCZOS)
cover.save(root/"assets/projects/metroidvania-v2-capture.webp","WEBP",quality=90,method=6)
print("Imported 9 actual viewport screenshots and cropped cover.")

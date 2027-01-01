"""Import only known actual Godot viewport screenshots, preserving aspect ratio."""
from pathlib import Path
import sys
import shutil
from PIL import Image, ImageOps

root = Path(__file__).resolve().parents[1]
src = Path(sys.argv[1]).resolve()
dest = root / "assets/projects/game-v2"
dest.mkdir(parents=True, exist_ok=True)
names = ["00-menu","A01","B01","C01","D01","D02","map","A04-wide","B05-tall","pause","game-over","B01-essential","B01-enriched","controls","journal","morph-tunnel","touch","boss-phase","cannon-fire","enemy-warning"]
for name in names:
    image = Image.open(src / (name+".png")).convert("RGB")
    if image.size != (1280,720):
        raise SystemExit(f"Unexpected game viewport size: {name} {image.size}")
    image.save(dest / (name+".webp"),"WEBP",quality=89,method=6)
# Card and ribbon format: precise center crop from a real game viewport.
cover = Image.open(src/"A01.png").convert("RGB")
cover = ImageOps.fit(cover,(1080,720),method=Image.Resampling.LANCZOS)
cover.save(root/"assets/projects/metroidvania-v2-capture.webp","WEBP",quality=90,method=6)
# Animate the original frames loaded by the actual Godot player, not an invented re-render.
if len(sys.argv) != 3:
    raise SystemExit("Usage: sync_orpheus_v2_captures.py SCREENSHOTS SPRITES")
sprites = Path(sys.argv[2]).resolve()
def frame(name):
    return Image.open(sprites / (name+".webp")).convert("RGBA").resize((256,256),Image.Resampling.LANCZOS)
def loop(name,frames,durations):
    images=[frame(f) for f in frames]
    images[0].save(dest/(name+".webp"),"WEBP",save_all=True,append_images=images[1:],duration=durations,loop=0,lossless=True,method=6)
    images[0].save(dest/(name+"-still.webp"),"WEBP",lossless=True,method=6)
    check=Image.open(dest/(name+".webp"))
    assert check.is_animated and check.n_frames>=3,(name,check.n_frames)
loop("hero-run",[f"player_run_{i:02d}" for i in range(1,7)],[90]*6)
loop("hero-jump",["player","player_jump","player_land","player"],[400,510,200,300])
shutil.copyfile(sprites/"player_morph.svg",dest/"hero-morph.svg")
print("Imported 20 actual viewport screenshots, cropped cover, two pose animations and original morph sprite.")

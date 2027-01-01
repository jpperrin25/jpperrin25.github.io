"""Add the standalone fullscreen control after copying the official Godot export.
Idempotent: the iframe has its own parent toolbar instead.
"""
from pathlib import Path
p = Path(__file__).resolve().parents[1] / "assets/games/orpheus/index.html"
s = p.read_text()
if 'viewport-fit=cover' not in s:
    s = s.replace('initial-scale=1.0">', 'initial-scale=1.0, viewport-fit=cover">', 1)
if 'href="fullscreen.css"' not in s:
    s = s.replace('</head>', '<link rel="stylesheet" href="fullscreen.css">\n\t</head>', 1)
if '<script src="fullscreen.js">' not in s:
    s = s.replace('</body>', '<script src="fullscreen.js"></script>\n\t</body>', 1)
assert 'viewport-fit=cover' in s and 'href="fullscreen.css"' in s and '<script src="fullscreen.js">' in s
p.write_text(s)

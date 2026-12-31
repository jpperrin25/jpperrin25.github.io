"""Generate a reproducible isometric visual for the ATLAS public case study."""
from pathlib import Path
from html import escape
ROOT=Path(__file__).resolve().parents[1]
svg=[]
def add(s):svg.append(s)
def project(p):
 x,y,z=p
 return (1085+(x-z)*54,478+(x+z)*28-y*47)
def poly(points,fill,stroke='#617b78',sw=1.5):
 coords=' '.join(f'{x:.2f},{y:.2f}' for x,y in map(project,points));add(f'<polygon points="{coords}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"/>')
def cuboid(x,y,z,w,h,d,palette):
 x0,x1=x-w/2,x+w/2;z0,z1=z-d/2,z+d/2
 top,front,right=palette
 poly([(x0,y,z1),(x1,y,z1),(x1,y+h,z1),(x0,y+h,z1)],front)
 poly([(x1,y,z0),(x1,y,z1),(x1,y+h,z1),(x1,y+h,z0)],right)
 poly([(x0,y+h,z0),(x1,y+h,z0),(x1,y+h,z1),(x0,y+h,z1)],top)
def tile(x,z,w,d,c):cuboid(x,-.25,z,w,.16,d,c)
def path(points,color,dash=False):
 pts=' '.join(f'{x:.2f},{y:.2f}' for x,y in map(project,points));add(f'<polyline points="{pts}" fill="none" stroke="{color}" stroke-width="10" stroke-opacity=".12" stroke-linecap="round" stroke-linejoin="round"/><polyline points="{pts}" fill="none" stroke="{color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" {"stroke-dasharray=\"9 7\"" if dash else ""}/>')
def label(x,y,z,text,color='#d1e4dc'):
 sx,sy=project((x,y,z));w=max(112,len(text)*8+28);add(f'<g><rect x="{sx-w/2:.1f}" y="{sy-15:.1f}" width="{w}" height="28" rx="8" fill="#0c1a21" stroke="{color}" stroke-opacity=".65"/><text x="{sx:.1f}" y="{sy+4:.1f}" text-anchor="middle" fill="{color}" font-family="DejaVu Sans Mono,monospace" font-size="13" font-weight="bold">{escape(text)}</text></g>')
def rack(x,z,n=3):
 tile(x,z,1.9,1.6,('#375756','#1c3238','#1f3a40'))
 for i in range(n):
  y=.08+i*.65;cuboid(x,y,z,1.45,.52,1.05,('#8aa7a4','#3b5f65','#294750'))
  for j in range(3): cuboid(x-.43+j*.34,y+.19,z+.54,.11,.08,.04,('#e4cb89','#b6ecb8','#74ac9c'))
def laptop(x,z):
 tile(x,z,2.1,1.8,('#2d5155','#1c3135','#284650'))
 cuboid(x,.05,z,1.55,.09,1.2,('#83a09c','#648178','#45636a'));cuboid(x,.14,z-.49,1.55,1.05,.14,('#c2d6ca','#4b7277','#25494f'));cuboid(x,.25,z-.40,1.3,.77,.035,('#87c2b9','#82bfb4','#529a9a'))
def depot(x,z,palette):
 tile(x,z,1.8,1.8,('#314b59','#23363e','#2a4755'))
 for i in range(3):cuboid(x,.08+i*.43,z,1.05,.34,1.05,palette)
add('''<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900" role="img" aria-labelledby="title desc"><title id="title">ATLAS IT LAB — infrastructure hybride</title><desc id="desc">Illustration isométrique originale d’un laboratoire réseau segmenté avec serveur, poste client, gateway, administration Ansible et sauvegarde Azure.</desc><defs><radialGradient id="glow" cx="67%" cy="47%" r="70%"><stop stop-color="#254a4c"/><stop offset=".68" stop-color="#101e24"/><stop offset="1" stop-color="#0a141b"/></radialGradient><pattern id="mesh" width="45" height="45" patternUnits="userSpaceOnUse"><path d="M45 0H0V45" fill="none" stroke="#b2d8d1" stroke-opacity=".11"/></pattern><linearGradient id="wash" x2="1" y2="1"><stop stop-color="#111d1d"/><stop offset="1" stop-color="#0c1620"/></linearGradient></defs><rect width="1600" height="900" fill="url(#glow)"/><rect width="1600" height="900" fill="url(#mesh)"/><g fill="none" stroke="#78a59b" stroke-opacity=".16"><circle cx="1100" cy="410" r="370"/><circle cx="1100" cy="410" r="350"/><circle cx="1100" cy="410" r="310" stroke-dasharray="6 13"/></g><path d="M58 90V58H90M1510 58h32v32M58 810v32h32M1542 810v32h-32" stroke="#bfae7a" stroke-width="3" fill="none" opacity=".8"/>''')
# Main board and its three separate slabs.
cuboid(0,-.8,0,8.2,.47,7.05,('#314b4c','#1c3038','#1e3843'))
tile(-2.05,1.6,3.8,3.55,('#365748','#263b36','#27443c'));tile(2.05,1.6,3.8,3.55,('#365748','#263b36','#27443c'));tile(0,-2.25,7.6,1.42,('#345364','#1e3640','#274653'))
# Segmented paths, management and encrypted copy, on their board.
path([(-2.1,.03,1.6),(-2.1,.03,.1),(0,.03,.1),(2.1,.03,.1),(2.1,.03,1.6)],'#9ceac4')
path([(-2.2,.04,-2.25),(0,.04,-2.25),(0,.04,.05)],'#71b5e5',True)
path([(-2.2,.04,-2.25),(-3.1,.04,-2.25),(-3.1,.04,1.6)],'#71b5e5',True)
path([(-2.2,.04,-2.25),(3.1,.04,-2.25),(3.1,.04,1.6)],'#71b5e5',True)
path([(2.1,.04,1.6),(3.6,.04,1.6),(3.6,.04,-.6),(5.15,.04,-.6),(5.15,.04,-2.0)],'#d9b670',True)
path([(.7,.04,-2.25),(1.6,.04,-2.25),(1.6,.04,-4.95),(3.15,.04,-4.95)],'#c5a5ef',True)
# separate cloud platforms
cuboid(5.2,-.63,-1.7,2.05,.45,3.2,('#29485b','#182c37','#233e52'))
depot(5.2,-1.65,('#86c1e3','#4e809f','#396581'))
# farthest devices first
laptop(-2.2,-2.25);rack(.6,-2.25,2);rack(0,.1,1);laptop(-2.05,1.6);rack(2.05,1.6,3)
label(-2.2,1.70,-2.25,'ANSIBLE','#92c8e6');label(.6,1.95,-2.25,'MCP PRIVÉ','#cab8ef');label(0,1.0,.1,'GATEWAY','#d1e5d8');label(-2.05,1.6,1.6,'CLIENT');label(2.05,2.5,1.6,'SERVEUR');label(5.2,1.66,-1.65,'AZURE BLOB','#f4d396');
add('''<g font-family="DejaVu Sans,sans-serif"><text x="90" y="170" font-size="20" font-weight="bold" letter-spacing="7" fill="#c7b77e">PROJET PERSONNEL / 2026</text><text x="87" y="285" font-size="114" font-weight="bold" letter-spacing="-6" fill="#f0ebdc">ATLAS</text><text x="89" y="371" font-size="70" font-weight="bold" letter-spacing="8" fill="#e2d9bf">IT LAB</text><rect x="92" y="417" width="134" height="5" rx="2" fill="#bfae7a"/><text x="90" y="470" font-size="27" fill="#bfd7ce">Infrastructure hybride</text><text x="90" y="512" font-size="22" fill="#a2b9b3">Systèmes · Réseaux · DevOps</text><text x="90" y="548" font-size="22" fill="#a2b9b3">Sécurité · Résilience</text></g><g font-family="DejaVu Sans Mono,monospace" font-size="15" font-weight="bold"><rect x="91" y="624" width="205" height="48" rx="10" fill="#203c42" stroke="#638c86"/><text x="109" y="654" fill="#c8e9dc">03 VM / 03 FRESH</text><rect x="310" y="624" width="203" height="48" rx="10" fill="#352e28" stroke="#b9a170"/><text x="330" y="654" fill="#ead5a9">RESTIC / AZURE</text><path d="M91 766H1509" stroke="#6e8d88" stroke-opacity=".4"/><text x="91" y="802" fill="#d5ba7d" letter-spacing="2">CONSTRUIRE / AUTOMATISER / RESTAURER</text><text x="1509" y="802" text-anchor="end" fill="#a6c4be" letter-spacing="2">ATLAS · LABORATOIRE</text></g></svg>''')
(ROOT/'assets/projects/atlas-it-lab-cover.svg').write_text(''.join(svg),encoding='utf-8')

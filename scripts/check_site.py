"""Check local resource paths, fragments, form labels and unique IDs."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
import sys
ROOT=Path(__file__).resolve().parent.parent
class Page(HTMLParser):
 def __init__(self):
  super().__init__(convert_charrefs=True); self.ids=[]; self.refs=[]; self.labels=[]; self.fields=[]; self.h1=0; self.mains=0
 def handle_starttag(self,tag,items):
  a=dict(items)
  if 'id' in a: self.ids.append(a['id'])
  if tag=='h1':self.h1+=1
  if tag=='main':self.mains+=1
  if tag=='label' and 'for' in a:self.labels.append(a['for'])
  if tag in ('input','textarea','select') and a.get('type')!='hidden':self.fields.append(a.get('id'))
  for key in ('href','src','action'):
   if key in a:self.refs.append(a[key])
errors=[]; pages={}
for f in [ROOT/'index.html',*sorted((ROOT/'html').glob('*.html'))]:
 p=Page();p.feed(f.read_text());pages[f.resolve()]=p
 if p.h1!=1:errors.append(f'{f.name}: expected one h1, got {p.h1}')
 if p.mains!=1:errors.append(f'{f.name}: expected one main')
 if len(p.ids)!=len(set(p.ids)):errors.append(f'{f.name}: duplicate IDs')
 for field in p.fields:
  if field not in p.labels:errors.append(f'{f.name}: missing label for {field}')
for f,p in pages.items():
 for ref in p.refs:
  u=urlsplit(ref)
  if u.scheme or u.netloc:continue
  target=(f.parent/unquote(u.path)).resolve() if u.path else f
  if not target.is_file():errors.append(f'{f.name}: missing {ref}')
  elif u.fragment and target in pages and unquote(u.fragment) not in pages[target].ids:errors.append(f'{f.name}: missing fragment {ref}')
for error in errors:print(error)
print(f'{len(pages)} pages checked; {len(errors)} error(s).')
sys.exit(bool(errors))

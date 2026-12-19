"""Validate emitted crawl metadata, canonical URLs and person identity links."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse
from xml.etree import ElementTree as ET
import json
ROOT=Path(__file__).resolve().parent.parent
BASE='https://jpperrin25.github.io/'
class Head(HTMLParser):
 def __init__(self):super().__init__();self.meta={};self.canon=[];self.titles=0;self.structured=[];self.in_json=False;self.buffer=''
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='meta':self.meta[a.get('name',a.get('property',''))]=a.get('content','')
  if tag=='link' and a.get('rel')=='canonical':self.canon.append(a['href'])
  if tag=='title':self.titles+=1
  if tag=='script' and a.get('type')=='application/ld+json':self.in_json=True;self.buffer=''
 def handle_data(self,data):
  if self.in_json:self.buffer+=data
 def handle_endtag(self,tag):
  if tag=='script' and self.in_json:self.structured.append(json.loads(self.buffer));self.in_json=False
errors=[];canonical_pages=set()
def require(test,msg):
 if not test:errors.append(msg)
for file in [ROOT/'index.html',*sorted((ROOT/'html').glob('*.html'))]:
 h=Head();h.feed(file.read_text());name=str(file.relative_to(ROOT))
 require(h.titles==1,name+': title count')
 require(len(h.canon)==1 and h.canon[0].startswith(BASE),name+': canonical')
 require(bool(h.meta.get('description')),name+': description')
 require(h.meta.get('og:url')==h.canon[0],name+': sharing URL mismatch')
 image=h.meta.get('og:image','');require(image.startswith(BASE) and (ROOT/urlparse(image).path.lstrip('/')).is_file(),name+': local share image')
 require(len(h.structured)==1,name+': missing structured graph')
 if h.structured:
  graph=h.structured[0]['@graph'];persons=[p for p in graph if p.get('@type')=='Person'];require(len(persons)==1 and persons[0]['name']=='Jean-Philippe Perrin',name+': person identity')
  page=next(p for p in graph if p.get('@type') in ['WebPage','ProfilePage']);require(page['url']==h.canon[0],name+': schema URL')
 if 'noindex' not in h.meta.get('robots',''):
  require(h.canon[0] not in canonical_pages,name+': duplicate indexable canonical');canonical_pages.add(h.canon[0])
 else:require(file.name=='reservation.html',name+': unexpected noindex')
ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'}
urls=[e.text for e in ET.parse(ROOT/'sitemap.xml').findall('s:url/s:loc',ns)]
require(len(urls)==len(set(urls)),'Duplicate sitemap URLs')
require(set(urls)==canonical_pages,'Sitemap does not match canonical indexable pages')
require('Sitemap: '+BASE+'sitemap.xml' in (ROOT/'robots.txt').read_text(),'robots sitemap missing')
require('Disallow: /' not in (ROOT/'robots.txt').read_text(),'Site crawling blocked')
for e in errors:print('ERROR',e)
print(f'SEO checked: {len(canonical_pages)} indexable canonical pages; {len(errors)} error(s).')
raise SystemExit(bool(errors))

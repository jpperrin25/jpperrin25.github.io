"""Search and sharing metadata for the canonical public portfolio."""
from html import escape
import json
from pathlib import Path
from urllib.parse import urlparse
from xml.etree import ElementTree as ET

BASE='https://jpperrin25.github.io/'
NAME='Jean-Philippe Perrin'
LINKEDIN='https://www.linkedin.com/in/jean-philippe-perrin-28353a93/'

def metadata(key,title,description,canonical,projects,pools):
 home=canonical==BASE
 full_title=f'{NAME} | Développeur web & logiciel à Rennes' if home else f'{title} — {NAME}'
 image='assets/portrait.jpg'
 project=next((p for p in projects if canonical.endswith('/projet-'+p['slug']+'.html')),None)
 pool=next((p for p in pools if canonical.endswith('/piscine-'+p['slug']+'.html')),None)
 selected=project or pool
 if selected and selected.get('image') and not selected['image'].endswith('.svg'):
  image='assets/projects/'+selected['image']
 image_url=BASE+image
 person={'@type':'Person','@id':BASE+'#person','name':NAME,'url':BASE,'image':BASE+'assets/portrait.jpg','description':'Développeur web et logiciel en formation à Epitech Rennes. Projets Java, développement web, DevOps et cloud.','sameAs':['https://github.com/jpperrin25',LINKEDIN],'affiliation':{'@type':'EducationalOrganization','name':'Epitech Rennes'},'homeLocation':{'@type':'Place','name':'Rennes, France'}}
 website={'@type':'WebSite','@id':BASE+'#website','url':BASE,'name':NAME+' — Portfolio','alternateName':NAME,'inLanguage':'fr-FR','publisher':{'@id':BASE+'#person'}}
 page={'@type':'ProfilePage' if key=='a-propos' else 'WebPage','@id':canonical+'#webpage','url':canonical,'name':full_title,'description':description,'inLanguage':'fr-FR','isPartOf':{'@id':BASE+'#website'},'author':{'@id':BASE+'#person'},'primaryImageOfPage':{'@type':'ImageObject','url':image_url}}
 if home or key=='a-propos':page['mainEntity']={'@id':BASE+'#person'}
 graph=json.dumps({'@context':'https://schema.org','@graph':[person,website,page]},ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
 alias=urlparse(canonical).path=='/html/contact.html' and title=='Contact professionnel'
 robots='noindex,follow' if alias else 'index,follow,max-image-preview:large'
 e=lambda s:escape(s,quote=True)
 return f'''<title>{e(full_title)}</title>
  <meta name="author" content="{NAME}">
  <meta name="robots" content="{robots}">
  <meta property="og:locale" content="fr_FR">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="{NAME} — Portfolio">
  <meta property="og:title" content="{e(full_title)}">
  <meta property="og:description" content="{e(description)}">
  <meta property="og:url" content="{e(canonical)}">
  <meta property="og:image" content="{e(image_url)}">
  <meta property="og:image:alt" content="{e(selected['name']+' — projet de '+NAME if selected else 'Portrait de '+NAME)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{e(full_title)}">
  <meta name="twitter:description" content="{e(description)}">
  <meta name="twitter:image" content="{e(image_url)}">
  <script type="application/ld+json">{graph}</script>'''

def write_index_files(root):
 """Use actual generated canonical pages, omit the compatibility alias."""
 import re
 urls=set()
 for p in [root/'index.html',*sorted((root/'html').glob('*.html'))]:
  source=p.read_text()
  if 'content="noindex,follow"' in source:continue
  match=re.search(r'<link rel="canonical" href="([^"]+)"',source)
  if match:urls.add(match.group(1))
 ET.register_namespace('','http://www.sitemaps.org/schemas/sitemap/0.9')
 tag=lambda s:'{http://www.sitemaps.org/schemas/sitemap/0.9}'+s
 tree=ET.Element(tag('urlset'))
 for url in sorted(urls):ET.SubElement(ET.SubElement(tree,tag('url')),tag('loc')).text=url
 ET.indent(tree,space='  ')
 (root/'sitemap.xml').write_bytes(ET.tostring(tree,encoding='utf-8',xml_declaration=True)+b'\n')
 (root/'robots.txt').write_text('User-agent: *\nAllow: /\n\nSitemap: '+BASE+'sitemap.xml\n',encoding='utf-8')

"""Avalon V4 compositions. Existing routes and project data remain canonical."""
from html import escape

def ribbon(words):
 phrase=''.join(f'<span>{escape(w)}</span><i aria-hidden="true">✦</i>' for w in words)
 return f'<div class="ribbon" role="group" aria-label="{escape(" · ".join(words),quote=True)}"><div class="ribbon-track" aria-hidden="true"><div>{phrase}</div><div>{phrase}</div></div></div>'

def page_ribbon(page, prefix, projects):
 if page == 'index':
  return ribbon(['Du terrain au code. Des idées aux usages.'])
 if page == 'a-propos':
  words=['Le terrain','La rigueur','La curiosité','Le collectif','Le terrain']
  return '<div class="ribbon ribbon-values" role="group" aria-label="Le terrain, la rigueur, la curiosité, le collectif"><p>Ce qui me guide</p><div class="value-window" aria-hidden="true"><div class="value-reel">'+''.join(f'<span>{w}</span>' for w in words)+'</div></div></div>'
 if page == 'experience':
  steps=[('Le terrain','Service & restauration'),('2022–2025','Coordination & événementiel'),('Aujourd’hui','Epitech & développement'),('La suite','Construire des solutions')]
  return '<div class="ribbon ribbon-journey" role="group" aria-label="Du terrain au développement"><div class="journey-line" aria-hidden="true"></div><ol>'+''.join(f'<li><span>{a}</span><strong>{b}</strong></li>' for a,b in steps)+'</ol></div>'
 if page == 'competences':
  rows=[]
  for words in [['Java','Spring Boot','PHP','Symfony','PostgreSQL'],['HTML','CSS','JavaScript','React','Docker','Linux']]:
   phrase='<i>+</i>'.join(f'<span>{w}</span>' for w in words)
   rows.append(f'<div class="ribbon-track" aria-hidden="true"><div>{phrase}</div><div>{phrase}</div></div>')
  return '<div class="ribbon ribbon-stack" role="group" aria-label="Backend, web, données et infrastructure">'+''.join(rows)+'</div>'
 if page == 'projets':
  def film_frame(p):
   attrs=' class="film-atlas"' if p['slug']=='atlas-it-lab' else ''
   height=169 if p['slug']=='atlas-it-lab' else 200
   return f'<a{attrs} href="{prefix}html/projet-{p["slug"]}.html"><img src="{prefix}assets/projects/{p["image"]}" alt="" width="300" height="{height}" loading="lazy"><span>{escape(p["name"])}</span><small>Découvrir ↗</small></a>'
  frames=''.join(film_frame(p) for p in projects)
  # One accessible copy; the duplicate is decorative and cannot receive focus.
  return '<div class="ribbon ribbon-film" role="group" aria-label="Les projets en images"><div class="film-track"><div>'+frames+'</div><div aria-hidden="true" inert>'+frames+'</div></div></div>'
 if page == 'piscine-epitech':
  lines=['$ explorer --web','HTML · CSS · JavaScript','$ construire --java','POO · interfaces · collections','$ administrer --sysadmin','Linux · réseau · services']
  return '<div class="ribbon ribbon-terminal" role="group" aria-label="Piscine Web, Java et SysAdmin"><div class="terminal-label"><span aria-hidden="true">● ● ●</span> EPITECH / LEARNING LOG</div><div class="terminal-window"><div class="terminal-reel" aria-hidden="true">'+''.join(f'<span>{escape(w)}</span>' for w in lines+lines[:2])+'</div></div><p>Expérimenter. Comprendre. Construire.</p></div>'
 if page == 'contact':
  return '<div class="ribbon ribbon-conversation"><p class="eyebrow">Tout commence par un échange</p><p class="conversation-phrase"><span>Une idée.</span> <span>Une rencontre.</span> <em>La suite à construire.</em></p><span class="conversation-rule" aria-hidden="true"></span></div>'
 return ''

def sculpture():
 return '''<div class="sculpture" aria-hidden="true"><div class="sculpture-grid"></div><div class="armillary"><div class="orbit orbit-a"></div><div class="orbit orbit-b"></div><div class="orbit orbit-c"></div><div class="orbit orbit-d"></div><div class="core"><span>A</span></div><span class="satellite satellite-a"></span><span class="satellite satellite-b"></span></div><span class="sculpture-note">L’idée prend forme.</span></div>'''

def skills_sculpture():
 faces=''.join(f'<span class="module-face face-{side}"></span>' for side in ['front','back','left','right','top','bottom'])
 modules=''.join(f'<div class="skill-module module-{n}">{faces}</div>' for n in range(1,5))
 return f'<div class="sculpture skill-machine" aria-hidden="true"><div class="sculpture-grid"></div><div class="module-assembly">{modules}<span class="assembly-axis axis-one"></span><span class="assembly-axis axis-two"></span></div><span class="sculpture-note">Chaque compétence trouve sa place.</span></div>'

def home_image(p):
 return 'pilotis-home-v41.webp' if p['slug']=='pilotis' else p['image']

def enhance(key, content, prefix, projects):
 page='case' if 'class="case-heading' in content else key
 if page == 'index':
  content=content.replace('<section class="home-hero wrap">','<section class="home-hero wrap"><div class="hero-composition"><div class="hero-words">',1)
  content=content.replace('<div class="hero-bottom">','</div>'+sculpture()+'</div><div class="hero-bottom">',1)
  content=content.replace('Le sens du terrain.<br><em>La force du code.</em>', '<span class="title-line">Le sens</span><span class="title-line">du terrain.</span><span class="title-line"><em>La force du code.</em></span>')
  start=content.index('<section class="section wrap" aria-labelledby="selected-title">')
  end=content.index('<section class="approach-section',start)
  chapters=[]
  for p in [next(p for p in projects if p['slug']==slug) for slug in ('jobboard','pilotis','popeye')]:
   demo = f'<a class="button" href="{p["demo"]}">Voir la démo JobBoard</a>' if p.get('demo') else ''
   chapters.append(f'<article class="chapter" data-chapter="{p["slug"]}"><a class="chapter-preview" href="{prefix}html/projet-{p["slug"]}.html" aria-label="Découvrir {p["name"]}"><img src="{prefix}assets/projects/{home_image(p)}" alt="" width="1536" height="1024" loading="lazy"></a><p class="eyebrow">{p["label"]}</p><h3>{p["name"]}</h3><p>{p["description"]}</p><a class="text-link" href="{prefix}html/projet-{p["slug"]}.html">Découvrir le projet</a>{demo}</article>')
  visuals=''.join(f'<a class="chapter-image" href="{prefix}html/projet-{p["slug"]}.html" aria-label="Découvrir {p["name"]}" data-chapter-image="{p["slug"]}"><img src="{prefix}assets/projects/{home_image(p)}" alt="" width="1536" height="1024" loading="lazy"></a>' for p in [next(p for p in projects if p['slug']==slug) for slug in ('jobboard','pilotis','popeye')])
  gallery=f'''<section class="chapter-section wrap section" aria-labelledby="selected-title"><div class="section-title"><div><p class="eyebrow">Du besoin à la réalisation</p><h2 id="selected-title">Des idées qui<br><em>prennent forme.</em></h2></div><a class="text-link" href="{prefix}html/projets.html">Tous les projets</a></div><div class="chapter-layout"><div class="chapter-copy">{''.join(chapters)}</div><div class="chapter-stage">{visuals}<span class="stage-caption">Concevoir. Construire. Faire fonctionner.</span></div></div></section>'''
  content=content[:start]+page_ribbon('index',prefix,projects)+gallery+content[end:]
 if page == 'a-propos':
  content=content.replace('<div class="portrait-block">','<div class="portrait-block portrait-depth"><span class="portrait-word" aria-hidden="true">LE TERRAIN.</span>',1)
  content=content.replace('<h2>Du service aux solutions.</h2>','<p class="story-quote" data-ink>Une expérience humaine.<br>Une nouvelle écriture.</p><h2>Du service aux solutions.</h2>',1)
 if page == 'experience':
  content=content.replace('<div class="timeline">','<div class="timeline"><span class="timeline-rail" aria-hidden="true"><span></span></span>',1)
 if page == 'competences':
  content=content.replace('<div class="wrap section-top">','<div class="wrap section-top"><div class="skill-intro"><p>Les compétences se relient.<br><em>Les solutions se construisent.</em></p>'+skills_sculpture()+'</div>',1)
  content=content.replace('<article class="skill-block" data-reveal>','<article class="skill-block" data-reveal><span class="skill-mark" aria-hidden="true">✳</span>')
 if page == 'projets':
  content=content.replace('<section class="wrap section-top"','<section class="wrap section-top project-exhibition"',1)
 if page == 'piscine-epitech':
  content=content.replace('<div class="projects-grid">','<div class="projects-grid pool-gallery">',1)
  content+=page_ribbon(page,prefix,projects)
 if page == 'contact':
  content=content.replace('<div class="contact-info">','<div class="contact-info"><div class="contact-orbit" aria-hidden="true"><span>UNE CONVERSATION</span><i>✦</i><span>UNE POSSIBILITÉ</span></div>',1)
 if page == 'case':
  content=content.replace('<div class="wrap case-cover">','<div class="wrap case-cover case-cinema">',1)
 if page not in ('index','piscine-epitech','case'):
  content+=page_ribbon(page,prefix,projects)
 return page,content

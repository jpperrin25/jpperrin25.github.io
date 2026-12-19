"""Portfolio rendering of the official Smart Fridge V2.23 workbook snapshot."""
from pathlib import Path
import json
from datetime import date
from html import escape as e
DATA=json.loads(Path(__file__).with_name('smartfridge_gantt_data.json').read_text())
def short(value):return date.fromisoformat(value).strftime('%d/%m/%Y')
def svg(rows,title):
 start=date(2026,10,26);end=date(2027,12,17);span=(end-start).days+1
 width=1500;left=570;plot=880;rowheight=42;height=160+len(rows)*rowheight
 def x(v):return left+(date.fromisoformat(v)-start).days/span*plot
 out=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}" role="img" aria-labelledby="title desc"><title id="title">{e(title)}</title><desc id="desc">Planning prévisionnel V2.23 du 26 octobre 2026 au 17 décembre 2027. Phases aval conditionnelles. Les dates ne sont pas des preuves de réalisation.</desc><rect width="100%" height="100%" fill="#253021"/><style>text{{font-family:Arial,sans-serif;fill:#f4f1e7}}.muted{{fill:#d3bd91;font-size:12px}}</style><text x="24" y="35" font-size="24">SMART FRIDGE / PLANNING V2.23</text><text x="24" y="60" class="muted">26.10.2026 → 17.12.2027 · Projet pédagogique · Phases aval sous conditions</text>']
 months=[('2026-10-26','OCT. 26'),('2026-12-01','DÉC.'),('2027-02-01','FÉV. 27'),('2027-04-01','AVR.'),('2027-06-01','JUIN'),('2027-08-01','AOÛT'),('2027-10-01','OCT.'),('2027-12-01','DÉC.')]
 for day,label in months:
  px=x(day);out.append(f'<path d="M{px:.1f} 110V{height-25}" stroke="#54604a"/><text x="{px:.1f}" y="98" class="muted">{label}</text>')
 gate=x('2026-12-18');out.append(f'<path d="M{gate:.1f} 115V{height-25}" stroke="#d3bd91" stroke-dasharray="5 5"/><text x="{gate+7:.1f}" y="118" class="muted">D4 · 18/12/26</text>')
 for i,r in enumerate(rows):
  y=135+i*rowheight;px=x(r['start']);w=max(5,x(r['end'])-px+plot/span)
  phase='.' not in r['wbs'];font=13 if phase else 12
  title=e(r['wbs']+' / '+r['title']);title=title if len(title)<75 else title[:72]+'…'
  out.append(f'<text x="24" y="{y+14}" font-size="{font}">{title}</text><text x="24" y="{y+29}" class="muted">{short(r["start"])} → {short(r["end"])}</text><rect x="{px:.1f}" y="{y}" width="{w:.1f}" height="19" rx="3" fill="{"#d3bd91" if phase else "#8f9e75"}"/>')
 out.append('</svg>');return ''.join(out)
def gantt(prefix):
 rows=DATA['rows'];phases=[r for r in rows if '.' not in r['wbs']];asset=Path(__file__).resolve().parents[1]/'assets/projects/smart-fridge'
 (asset/'gantt-final-phases.svg').write_text(svg(phases,'Smart Fridge : les dix phases du Gantt final'))
 (asset/'gantt-final-complet.svg').write_text(svg(rows,'Smart Fridge : Gantt final complet, dix phases et 58 tâches'))
 details=[]
 for phase in phases:
  tasks=[r for r in rows if r['wbs'].startswith(phase['wbs']+'.')]
  items=''.join(f'<li><h4>{e(r["wbs"])} / {e(r["title"])}</h4><p>{short(r["start"])} → {short(r["end"])} · {r["duration"]:g} jours ouvrés</p><p><strong>Responsable prévu :</strong> {e(r["owner"]) or "—"}<br><strong>Prédécesseurs :</strong> {e(r["predecessors"]) or "Aucun"}</p></li>' for r in tasks)
  details.append(f'<details class="sf-question sf-phase-detail"><summary><span class="sf-number">PHASE {phase["wbs"]}</span><span class="sf-question-title">{e(phase["title"].capitalize())}</span><span class="sf-question-toggle" aria-hidden="true">+</span></summary><div><p>{short(phase["start"])} → {short(phase["end"])}</p><ol>{items}</ol></div></details>')
 return f'''<div class="sf-gantt-block"><p class="eyebrow">Planning final / V2.23</p><h3>Dix phases.<br><em>Des dépendances, pas des promesses.</em></h3><p>Le planning va du 26 octobre 2026 au 17 décembre 2027. Le point D4, prévu le 18 décembre 2026, sépare la préparation de décision des phases aval conditionnelles. Les chevauchements montrent les activités à coordonner.</p><div class="sf-final-gantt-scroll" tabindex="0" role="region" aria-label="Frise des dix phases du Gantt final, défilement horizontal"><img src="{prefix}assets/projects/smart-fridge/gantt-final-phases.svg" alt="Gantt final V2.23 : cadrage, recherche, idéation, faisabilité, décision, conception, développement, certification, commercialisation et pilotage." width="1500" height="580" loading="lazy"></div><p class="small-note">Sur petit écran, faites défiler la frise horizontalement. Les dates et dépendances sont également lisibles dans les phases dépliables ci-dessous.</p><div class="actions"><a class="button" href="{prefix}assets/projects/smart-fridge/gantt-final-complet.svg">Agrandir le Gantt complet · 58 tâches ↗</a><a class="button button-quiet" href="{prefix}assets/projects/smart-fridge/gantt-final-v2-23.xlsx" download>Télécharger le classeur final ↓</a></div><div class="sf-final-phases">{''.join(details)}</div><p class="small-note">Source : classeur officiel V2.23, onglet Gantt. Dates, responsables et dépendances repris du document ; aucune tâche n’est déclarée réalisée par cette frise. Les moyens du scénario industriel restent distincts du binôme étudiant.</p></div>'''

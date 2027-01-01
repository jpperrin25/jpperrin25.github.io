"""Generate the static portfolio. Run from any directory with Python 3."""
from pathlib import Path
from html import escape
from v4_components import enhance
from seo import metadata, write_index_files

ROOT = Path(__file__).resolve().parent.parent
LINKEDIN = 'https://www.linkedin.com/in/jean-philippe-perrin-28353a93/'
GITHUB = 'https://github.com/jpperrin25'
EMAIL = 'jean-philippe1.perrin@epitech.eu'
NAV = [('index','Accueil'),('a-propos','À propos'),('experience','Expérience'),('competences','Compétences'),('projets','Projets'),('piscine-epitech','Piscine Epitech'),('contact','Contact')]
PROJECTS = [
 dict(slug='jobboard',name='Jobboard',category='web',label='Web · Projet en équipe',state='Démonstration en ligne',stack=['PHP','Symfony','PostgreSQL','Docker'],image='jobboard-v33.webp',
 title='Un recrutement plus lisible, des deux côtés.',
 description='Une plateforme qui relie candidats, recruteurs et administrateurs autour des offres et des candidatures.',
 need='Rassembler les offres, les profils et le suivi des candidatures dans un même parcours, avec des accès adaptés à chaque rôle.',
 work=['Développement d’une application Symfony avec des parcours candidats, entreprises et administration.','Organisation des données autour des utilisateurs, offres et candidatures avec PostgreSQL.','Travail collaboratif et environnement conteneurisé avec Docker.'],
 lesson='Ce projet m’a fait passer d’une page web à une application : logique métier, persistance des données, rôles utilisateurs et travail en équipe.',
 next='Préparer un environnement de démonstration et vérifier la configuration de production avant la mise en ligne.',
 repo=GITHUB+'/T-WEB-501-REN-5-1-job_board-1'),
 dict(slug='pilotis',name='PILOTIS',category='web metier',label='Application métier · Projet personnel',state='Conception en cours',stack=['Java','Spring Boot','PostgreSQL','React / Next.js','TypeScript'],image='pilotis-hd-v45.webp',
 title='Le terrain comme point de départ.',
 description='Un outil de gestion et de pilotage pour la restauration, né de mon expérience des achats, des stocks et des pertes.',
 need='Relier les achats, fournisseurs, mouvements de stock et inventaires pour mieux comprendre l’activité d’un établissement.',
 work=['Conception du périmètre métier et des données à centraliser.','Définition d’une architecture cible Java / Spring Boot, PostgreSQL et Flyway.','Exploration d’une interface React / Next.js et TypeScript autour des usages opérationnels.'],
 lesson='PILOTIS, initié sous le nom BarStock, relie mon expérience en restauration à mes apprentissages en architecture applicative et gestion des données.',
 next='Construire progressivement les parcours d’inventaire et les règles de calcul, puis les confronter à des cas métier.',repo=None),
 dict(slug='site-praticienne',name='Site de praticienne',category='web',label='Frontend · Site professionnel',state='En développement',stack=['Astro','TypeScript','HTML','CSS','UX / SEO'],image='praticienne-hd-v45.webp',
 title='Une première rencontre, avant le rendez-vous.',
 description='Un site vitrine pour une psychothérapeute : une identité rassurante, une navigation claire et une attention portée à l’accessibilité.',
 need='Traduire l’univers de la praticienne en une expérience qui facilite la découverte de son accompagnement et la prise de rendez-vous.',
 work=['Conception d’une architecture de pages et d’une identité visuelle cohérente.','Développement avec Astro et TypeScript, HTML sémantique et CSS responsive.','Travail sur le référencement, la qualité du code et l’intégration prévue de Calendly.'],
 lesson='Ce projet me fait travailler la relation entre intention graphique, lecture, accessibilité et maintenabilité du code.',
 next='Affiner les contenus et les parcours, vérifier les écrans et finaliser la prise de rendez-vous.',repo=None),
 dict(slug='metroidvania',name='ORPHEUS · Néréide-7',category='logiciel',label='Game development · Refonte personnelle',state='V2.3 · Alpha jouable en ligne',stack=['Godot 4.8','GDScript','Physique 2D','JSON','Tests moteur'],image='nereide-7-v23-cinematic.webp',
 title='Un signal perdu. Un monde à déchiffrer.',
 description='Refonte personnelle jouable dans le navigateur : quatre biomes, vingt salles, cinq boss à phases, guidage, conduits physiques et tactile sous Godot 4.8.',
 need='Transformer le prototype Epitech Java en une campagne 2D personnelle interconnectée, dont les capacités, les combats et les sauvegardes peuvent être vérifiés.',
 work=['Moteur Godot 4.8/GDScript, collisions, caméra bornée et système de combat.','Vingt salles originales, quatre biomes, quatre secrets, cinq pouvoirs et vingt archives.','Persistance locale, vérification du graphe et recette moteur automatisée.'],
 lesson='Le temps réel impose de relier états, collisions, ressources, tests et conception des niveaux.',
 next='Affiner les animations et l’équilibrage avec des playtests humains. Alpha jouable, pas un jeu commercial finalisé.',repo=None),
 dict(slug='popeye',name='Popeye',category='infra',label='DevOps · Projet réalisé en solo',state='Cinq services intégrés',stack=['Docker Compose','Python','Java','Node.js','Redis','PostgreSQL'],image='popeye-v39.webp',
 title='Faire fonctionner les services ensemble.',
 description='La conteneurisation d’une application de vote distribuée, depuis le vote jusqu’à l’affichage des résultats.',
 need='Assembler des services de langages différents et rendre leur exécution reproductible dans un environnement commun.',
 work=['Intégration de Poll, Redis, Worker Java, PostgreSQL et Result.','Travail sur la conteneurisation, les échanges entre services et les dépendances de démarrage.','Configuration de PostgreSQL, sécurisation des rôles et documentation du projet.'],
 lesson='Popeye me fait relier développement et exploitation : un service doit être configurable, observable et compréhensible pour la personne qui le reprend.',
 next='Finaliser la présentation publique du dépôt et y rendre le parcours de démarrage facilement consultable.',repo=None),
 dict(slug='orpheus',name='ORPHEUS AI',category='ia',label='IA · Architecture & recherche',state='Étude & conception',stack=['Python envisagé','FastAPI','Pydantic','MCP','API'],image='orpheus-v35.webp',
 title='Orchestrer l’IA avec méthode.',
 description='Une étude d’environnement d’ingénierie augmenté par l’IA : agents, outils, mémoire, permissions et vérification.',
 need='Concevoir un système modulaire capable de coordonner des modèles et outils avec des actions traçables et des permissions maîtrisées.',
 work=['Audit de solutions existantes et étude des architectures d’agents.','Définition des composants : orchestration, mémoire, outils et contrôle des permissions.','Exploration d’un socle Python / FastAPI / Pydantic et de connexions API, CLI et MCP.'],
 lesson='Je distingue la vision du système et ce qui reste à construire. Le travail actuel porte sur la recherche, le cadrage et la conception.',
 next='Prioriser un premier périmètre vérifiable avant de développer les composants. Les technologies présentées sont envisagées.',repo=None),
 dict(slug='smart-fridge',name='Smart Fridge',category='metier',label='Analyse métier · Projet pédagogique',state='Dossier final & soutenance',stack=['Cadrage','PMP','Budget','Risques','Go / No-Go'],image='smart-fridge-v33.webp',
 title='Savoir quoi construire, et pourquoi.',
 description='Une étude d’opportunité pour un réfrigérateur connecté : besoins, faisabilité, ressources, coûts et risques.',
 need='Préparer une décision argumentée sur l’intérêt et la viabilité du projet, avant de chercher à fabriquer un produit.',
 work=['Structuration du cadrage et du plan de recherche utilisateurs, marché et concurrence.','Préparation du PMP, du planning, du budget et de l’analyse des risques.','Définition d’un banc d’essai indépendant et limité autour de la température.'],
 lesson='La technique commence par une question bien posée. Ce projet travaille la décision, les hypothèses et les critères de validation.',
 next='Dossier de cadrage et soutenance finalisés. Les validations terrain et techniques restent des étapes planifiées du scénario.',repo=GITHUB+'/smart-fridge'),
]

PROJECTS.insert(5, dict(slug='chocolatine',name='Chocolatine',category='infra',label='DevOps · Intégration continue',state='V1.1 livrée',stack=['GitHub Actions','Docker','Bash','C','TypeScript'],image='chocolatine-v39.webp',
 title='Deux validations. Un commit transmis.',
 description='Une CI conteneurisée pour vérifier deux calculatrices C et Web, diagnostiquer les échecs et ne répliquer que le commit validé.',
 need='Faire exécuter des tâches reproductibles à chaque évolution du code et rendre leur résultat visible dans GitHub.',
 work=['Mise en place de premiers workflows GitHub Actions : déclenchement, taille du dépôt et mirroring.','Préparation d’une chaîne de vérifications pour le projet Chocolatine.','Organisation des jobs, des conditions d’exécution et de la configuration YAML.'],
 lesson='Ce travail me fait aborder la qualité comme un processus : décider ce qui doit être contrôlé, quand et avec quel résultat attendu.',
 next='Compléter le workflow, vérifier les scénarios de réussite et d’échec, puis ajouter le lien du dépôt public.',repo=None))

PROJECTS.append(dict(slug='cloud-lab',name='Personal Cloud Lab · Azure',category='infra reseau',label='Cloud & DevOps · Projet personnel',state='Socle cloud personnel en développement',stack=['Microsoft Azure','Docker','PostgreSQL','Blob Storage','Entra / RBAC'],image='cloud-lab-azure-v2.webp',
 title='Comprendre ce qui fait tourner le code.',description='Un socle Azure personnel pour préparer l’hébergement de mes sites et outils : conteneurs, données persistantes, réseau et administration.',
 need='Faire fonctionner une application conteneurisée dans un environnement cloud compréhensible et exploitable.',work=[],lesson='Relier développement, réseau, données et exploitation.',next='Valider les accès de service durables et consolider la reproductibilité.',repo=None))

# ATLAS is an independent educational lab; no personal or production network data.
PROJECTS.insert(0, dict(slug='atlas-it-lab', name='ATLAS IT LAB', category='infra reseau', label='DevOps & réseaux · Projet personnel', state='MVP hybride validé', stack=['Debian','Ansible','nftables','Restic','Azure Blob','Python / MCP','GitHub Actions'], image='atlas-it-lab-cinematic.webp',
 title='Administrer, automatiser, sécuriser et restaurer.',
 description='Un laboratoire de SI de PME : réseau segmenté, configuration reproductible, supervision, sauvegarde Azure et observateur IA privé.',
 need='Passer d’exercices isolés à une infrastructure cohérente, dont je peux expliquer les choix, reproduire la configuration et démontrer la résilience.',
 work=['Construction de trois VM Debian et d’une passerelle filtrante, avec réseau de gestion séparé des deux LAN de données.','Déploiement Ansible par SSH, second passage sans changement et reconstruction de clones de démonstration indépendants.','Supervision DNS/HTTP, incidents contrôlés, sauvegarde Restic chiffrée et restauration vérifiée localement puis depuis Azure Blob.','Observateur Python MCP à trois outils en lecture seule, accessible via un tunnel privé ChatGPT ; contrôle CI et scan de secrets.'],
 lesson='Apprendre à relier le réseau, les services, la sécurité, l’automatisation et le diagnostic, en vérifiant les résultats plutôt qu’en multipliant les technologies.',
 next='Approfondir la reconstruction sur un autre hôte, la supervision multi-sites et les architectures VPN ; pas de revendication de disponibilité en production.',repo=GITHUB+'/ATLAS-IT-LAB'))

POOLS = [
 dict(slug='web',name='Piscine Web',category='web',label='Epitech · Développement web',state='Apprentissages & exercices',stack=['HTML','CSS','JavaScript','PHP'],image='piscine-web-v39.webp',
 title='De la structure d’une page à ses interactions.',
 description='Une progression par exercices pour construire des pages, les mettre en forme et leur apporter des comportements en JavaScript.',
 need='Comprendre les bases du Web en pratiquant : structure, présentation, interactions et échanges côté serveur.',
 work=['Structuration de pages avec HTML et mise en forme avec CSS.','Manipulation du DOM, événements et logique en JavaScript.','Découverte de PHP et des échanges entre navigateur et serveur.'],
 lesson='Ces exercices constituent le socle que je réutilise dans mes interfaces et mes projets web, en renforçant progressivement lisibilité et organisation.',
 next='Rassembler les exercices dans les dépôts publics et ajouter ici leurs liens.',repo=None),
 dict(slug='java',name='Piscine Java',category='logiciel',label='Epitech · Programmation Java',state='Apprentissages & exercices',stack=['Java','POO','Interfaces','Collections'],image='piscine-java-v39.webp',
 title='Structurer la logique, au-delà d’un script.',
 description='Une immersion dans Java et la programmation orientée objet, avec des exercices progressifs pour organiser les responsabilités du code.',
 need='Passer d’une suite d’instructions à des objets et des contrats qui rendent le code plus compréhensible et réutilisable.',
 work=['Pratique des classes, de l’encapsulation, de l’héritage et du polymorphisme.','Utilisation d’interfaces, de collections et de génériques.','Approfondissement progressif de l’organisation du code et de la gestion des erreurs.'],
 lesson='La piscine Java nourrit ma façon de découper un problème et de relier les composants, des exercices jusqu’aux projets Java.',
 next='Organiser les dépôts des différentes journées et ajouter leurs liens publics.',repo=None),
 dict(slug='sysadmin',name='Piscine SysAdmin',category='infra',label='Epitech · Systèmes & réseaux',state='Laboratoires & exercices',stack=['Linux','Debian','VirtualBox','Réseaux'],image='piscine-sysadmin-v39.webp',
 title='Comprendre l’environnement qui fait tourner le code.',
 description='Des laboratoires sur machines virtuelles pour pratiquer Linux, la configuration réseau et l’administration des services.',
 need='Comprendre comment une machine, ses services et son réseau sont configurés avant d’y faire fonctionner une application.',
 work=['Préparation de machines virtuelles Debian et pratique de l’environnement Linux.','Configuration d’un laboratoire client et passerelle, avec DNS et DHCP.','Documentation des manipulations et vérification de la communication entre les machines.'],
 lesson='Ces laboratoires me font relier les commandes et la configuration à leurs effets concrets sur le réseau et les services.',
 next='Consolider les comptes rendus des laboratoires et ajouter les dépôts publics correspondants.',repo=None),
]

# Public destinations verified against GitHub on 7 December 2026.
for project in PROJECTS:
 if project['slug'] == 'popeye': project['repo'] = GITHUB+'/popeye'
 if project['slug'] == 'metroidvania': project['repo'] = GITHUB+'/2d-game/tree/feature/orpheus-v2/v2'
 if project['slug'] == 'chocolatine':
  project['repo'] = GITHUB+'/chocolatine'
  project['next'] = 'Explorer les scénarios de validation et lancer la version fonctionnelle depuis le dépôt public.'
 if project['slug'] == 'jobboard':
  project['repo'] = None
  project['demo'] = 'https://jobboard-jpperrin25.onrender.com/'
  project['state'] = 'Démonstration en ligne'
  project['next'] = 'La démonstration est accessible en ligne pour découvrir les parcours de l’application.'
 if project['slug'] == 'popeye': project['next'] = 'Le dépôt public rassemble le code, la configuration et le parcours de démarrage documenté.'
for pool in POOLS:
 pool['next'] = 'Retrouvez ci-dessous les journées disponibles sur GitHub, avec leur code ou leur documentation.'

POOL_REPOS = {
 'web': [(f'Journée {day:02d}', f'web-pool-day{day:02d}', 'Exercices et code de la journée.') for day in [1,2,3,6,7,8,9,10]],
 'java': [(f'Journée {day:02d}', f'javapoold{day:02d}', 'Pratique de Java et progression par exercices.') for day in range(1,11)],
 'sysadmin': [
  ('Journée 01 · Debian & accès', 'nsapoold01', 'Installation, comptes, SSH, Fail2ban et pare-feu.'),
  ('Journée 02 · Réseau', 'nsapoold02', 'Passerelle, DHCP, DNS, routage et NAT.'),
  ('Journée 03 · Serveur web', 'nsapoold03', 'Apache, PHP, MariaDB et installation des services.'),
  ('Journée 04 · Infrastructure', 'nsapoold04', 'Backend Symfony, accès protégés, HTTPS et sauvegardes.'),
  ('Journée 05 · Vers Ansible', 'nsapoold05', 'Laboratoire préparé ; automatisation Ansible à poursuivre.'),
 ],
}

def repositories(p, prefix, pool=False):
 if pool:
  repos = POOL_REPOS[p['slug']]
  title = 'Les journées, dans le code.'
  intro = 'Explorez les exercices et les comptes rendus disponibles. Chaque carte ouvre le dépôt de la journée.'
  if p['slug'] == 'sysadmin': intro = 'Les README présentent les manipulations et les vérifications de chaque laboratoire. Les machines virtuelles ne sont pas publiées.'
 else:
  repos = [(p['name'], p['repo'].removeprefix(GITHUB+'/'), 'Code source et documentation du projet.')] if p['repo'] else []
  if p['slug'] == 'chocolatine': repos = [('Chocolatine · Démonstration', 'chocolatine', 'Code et configuration livrés : version fonctionnelle, scénario négatif et setup local.')]
  title = 'Explorer le projet sur GitHub.'
  intro = 'Retrouvez le code et la documentation pour prolonger la découverte du projet.'
 if not repos: return ''
 cards = ''.join(f'<a class="repository-card" href="{GITHUB}/{escape(repo,quote=True)}"><span class="repository-platform">GitHub · dépôt public</span><h3>{escape(label)}</h3><p>{escape(desc)}</p><span class="repository-name">jpperrin25 / {escape(repo)}</span><span class="repository-action">Consulter le dépôt</span></a>' for label,repo,desc in repos)
 return f'<section class="wrap section repository-section" aria-labelledby="repositories-title"><div class="section-title" data-reveal><div><p class="eyebrow">Du parcours aux sources</p><h2 id="repositories-title">{title}</h2><p class="repository-intro">{intro}</p></div><span class="repository-count">{len(repos)} dépôt{"s" if len(repos)>1 else ""}</span></div><div class="repository-grid">{cards}</div></section>'

def tags(values):
 return '<ul class="tags" aria-label="Technologies et domaines">'+''.join('<li>'+escape(x)+'</li>' for x in values)+'</ul>'

def art(p, prefix, large=False):
 if p['slug']=='metroidvania' and p['image']=='nereide-7-v23-cinematic.webp':
  return f'<figure class="project-art art-metroidvania"><img src="{prefix}assets/projects/{p["image"]}" alt="Illustration originale Néréide-7 — Lost Signal, armure et ruines extraterrestres" width="480" height="320" loading="{"eager" if large else "lazy"}"><figcaption>Illustration originale · NÉRÉIDE-7 V2.3</figcaption></figure>'
 if p['image']:
  return f'<figure class="project-art art-{p["slug"]}"><img src="{prefix}assets/projects/{p["image"]}" alt="Illustration de présentation du projet {escape(p["name"])}" width="480" height="{320 if p["image"].endswith(("-v33.webp", "-v35.webp", "-v39.webp")) else 270 if p["slug"]=="pilotis" else 320 if p["slug"] in ("site-praticienne","atlas-it-lab") else 480}" loading="{"eager" if large else "lazy"}"><figcaption>Visuel conceptuel · présentation du projet</figcaption></figure>'
 if p['slug']=='jobboard':
  return '<div class="project-art art-jobboard" role="img" aria-label="Schéma du parcours de recrutement"><div class="blueprint-top"><span>JOBBOARD</span><span>PARCOURS UTILISATEURS</span></div><div class="jobboard-mark">Des profils.<br>Des opportunités.</div><div class="role-flow"><span>Candidat</span><span>Offre</span><span>Recruteur</span></div><span class="art-caption">Application Symfony · PostgreSQL</span></div>'
 if p['slug']=='popeye':
  return '<div class="project-art art-popeye" role="img" aria-label="Chaîne des services de vote"><div class="blueprint-top"><span>POPEYE</span><span>APPLICATION DISTRIBUÉE</span></div><div class="service-flow"><span>Poll</span><span>Redis</span><span>Worker</span><span>PostgreSQL</span><span>Result</span></div><span class="art-caption">Un vote. Cinq services. Un environnement.</span></div>'
 return '<div class="project-art art-fridge" role="img" aria-label="Les trois dimensions de l’étude de faisabilité"><div class="blueprint-top"><span>SMART FRIDGE</span><span>ÉTUDE D’OPPORTUNITÉ</span></div><div class="fridge-mark"><span>Besoin</span><span>Faisabilité</span><span>Viabilité</span></div><span class="art-caption">Cadrer avant de construire.</span></div>'

def demo_button(p):
 return f'<a class="button" href="{escape(p["demo"],quote=True)}">Voir la démo JobBoard</a>' if p.get('demo') else ''

def project_card(p,prefix,level=3,pool=False):
 route = ('piscine-' if pool else 'projet-') + p['slug']
 url = f'{prefix}html/{route}.html'
 demo = f'<div class="actions">{demo_button(p)}</div>' if p.get('demo') else ''
 return f'<article class="project-card" data-project-category="{p["category"]}" data-reveal><a class="project-image-link" href="{url}" aria-label="Explorer {escape(p["name"],quote=True)}">{art(p,prefix)}</a><div class="project-copy"><p class="eyebrow">{p["label"]}</p><h{level}><a href="{url}">{p["name"]}</a></h{level}><p>{p["description"]}</p><p class="project-state">{p["state"]}</p>{tags(p["stack"][:4])}<a class="text-link" href="{url}">Explorer {p["name"]}</a>{demo}</div></article>'

def cta(prefix):
 return f'<section class="contact-banner wrap" data-reveal><div><p class="eyebrow">La suite se construit ensemble</p><h2>Un besoin concret.<br>Une conversation pour commencer.</h2></div><a class="button" href="{prefix}html/contact.html">Parlons de votre opportunité</a></section>'

def heading(kicker,title,description):
 return f'<header class="page-heading wrap"><p class="eyebrow">{kicker}</p><h1>{title}</h1><p class="lead">{description}</p></header>'

def shell(key,title,description,content,prefix='../',canonical=None):
 page,content=enhance(key,content,prefix,PROJECTS)
 nav=''.join(f'<a href="{prefix}{"index.html" if slug=="index" else "html/"+slug+".html"}"'+(' aria-current="page"' if slug==key else '')+f'>{label}</a>' for slug,label in NAV)
 canonical=canonical or ('https://jpperrin25.github.io/' if key=='index' else f'https://jpperrin25.github.io/html/{key}.html')
 return f'''<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="{escape(description,quote=True)}">
  <meta name="theme-color" content="#273223">
  {metadata(key,title,description,canonical,PROJECTS,POOLS)}
  <link rel="canonical" href="{canonical}">
  <link rel="icon" href="{prefix}assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="{prefix}css/site.css?v=4.21">
  <link rel="stylesheet" href="{prefix}css/v4.css?v=4.23">
{'  <link rel="stylesheet" href="'+prefix+'css/atlas.css?v=2">' + chr(10) if canonical.endswith('/projet-atlas-it-lab.html') else ''}{'  <link rel="stylesheet" href="'+prefix+'css/orpheus-game-v2.css?v=4">' + chr(10) + '  <script type="module" src="'+prefix+'js/orpheus-play.js?v=2"></script>' + chr(10) if canonical.endswith('/projet-metroidvania.html') else ''}  <script type="module" src="{prefix}script.js?v=4.22"></script>
</head>
<body class="v4" data-page="{page}"><div class="reading-progress" aria-hidden="true"></div>
  <a class="skip-link" href="#contenu">Aller au contenu</a>
  <header class="site-header"><div class="nav-wrap wrap">
    <a class="brand" href="{prefix}index.html" aria-label="Jean-Philippe Perrin, accueil"><img class="brand-logo" src="{prefix}assets/logo-avalon.jpg" alt="Avalon" width="1728" height="855"><span>Jean-Philippe<br>Perrin</span></a>
    <button class="menu-toggle" type="button" aria-controls="site-navigation" aria-expanded="false" data-menu-toggle hidden>Menu <span aria-hidden="true">☰</span></button>
    <nav id="site-navigation" aria-label="Navigation principale">{nav}</nav>
  </div></header><button class="motion-control" type="button" data-motion-toggle aria-pressed="false" hidden>Mettre les animations en pause</button>
  <main id="contenu">{content}</main>
  <footer class="site-footer wrap v4-footer"><div><a class="footer-name" href="{prefix}index.html">Jean-Philippe Perrin</a><p>Le sens du terrain. L’envie de construire.</p></div><nav aria-label="Réseaux et contact"><a href="{GITHUB}">GitHub</a><a href="{LINKEDIN}">LinkedIn</a><a href="mailto:{EMAIL}">E-mail</a><a href="tel:+33680132515">Téléphone</a></nav><p class="copyright">© 2026 · Conçu avec intention.</p></footer>
</body>
</html>
'''

def home(prefix):
 return f'''<section class="home-hero wrap"><div class="hero-eyebrow"><p class="eyebrow">Développement web & logiciel</p><span class="location">Rennes · Bretagne</span></div><h1>Le sens du terrain.<br><em>La force du code.</em></h1><p class="hero-intro">Je suis Jean-Philippe Perrin, développeur en formation MSc chez Epitech. Je relie plus de dix ans d’expérience métier à la conception d’applications web, de logiciels et d’outils utiles.</p><div class="hero-actions"><a class="button" href="{prefix}html/projets.html">Découvrir mes projets</a><a class="button button-quiet" href="{prefix}html/contact.html">Me contacter</a></div><div class="hero-bottom"><p><strong>Une alternance pour construire la suite.</strong><br>À partir de janvier 2027 · 3 semaines en entreprise / 1 semaine en formation</p><a class="text-link" href="{prefix}html/a-propos.html">Découvrir mon parcours</a></div></section>
 <section class="section wrap" aria-labelledby="selected-title"><div class="section-title" data-reveal><div><p class="eyebrow">Du besoin à la réalisation</p><h2 id="selected-title">Des projets qui racontent<br>ma façon de travailler.</h2></div><a class="text-link" href="{prefix}html/projets.html">Tous les projets</a></div><div class="projects-grid">{''.join(project_card(p,prefix) for p in [p for p in PROJECTS if p['slug'] in ('jobboard','pilotis')])}</div></section>
 <section class="approach-section section" aria-labelledby="approach-title"><div class="wrap approach-layout"><div data-reveal><p class="eyebrow">Une méthode qui se construit</p><h2 id="approach-title">Comprendre avant de coder.<br>Vérifier avant de livrer.</h2><p>Mon expérience m’a appris à poser les bonnes questions. Mes projets m’apprennent à les traduire en données, en interfaces et en logiciels.</p><a class="text-link" href="{prefix}html/competences.html">Mes compétences en pratique</a></div><ol class="approach-list"><li data-reveal><span>Comprendre</span><p>Partir des usages et des contraintes du terrain.</p></li><li data-reveal><span>Structurer</span><p>Organiser les données, les responsabilités et les parcours.</p></li><li data-reveal><span>Construire & vérifier</span><p>Développer, tester, documenter et améliorer.</p></li></ol></div></section>
 <section class="section wrap about-preview" data-reveal><img src="{prefix}assets/portrait.jpg" alt="Jean-Philippe Perrin" width="600" height="800" loading="lazy"><div><p class="eyebrow">Une nouvelle expertise. Une expérience déjà solide.</p><h2>Je change de métier.<br>Je garde mon exigence.</h2><p>Hôtellerie, restauration, événementiel : j’ai appris à prendre des responsabilités, coordonner et garder le cap. Aujourd’hui, je mets cette même énergie dans le développement.</p><a class="text-link" href="{prefix}html/experience.html">Ce que le terrain m’a appris</a></div></section>{cta(prefix)}'''

def about(prefix):
 return heading('À propos','Un parcours singulier.<br>Une direction claire.','Je construis une nouvelle expertise en informatique avec la maturité, la curiosité et la rigueur acquises sur le terrain.')+f'''<section class="wrap about-layout section-top"><div class="portrait-block"><img src="{prefix}assets/portrait.jpg" alt="Portrait de Jean-Philippe Perrin" width="600" height="800"><p>Jean-Philippe Perrin · Rennes</p></div><div class="prose"><h2>Du service aux solutions.</h2><p>Après plus de dix ans dans l’hôtellerie, la restauration et l’événementiel, j’ai choisi de me consacrer à l’informatique. Je retrouve dans le développement ce qui me motive : comprendre une situation, résoudre un problème et améliorer le quotidien de ceux qui utilisent un outil.</p><p>Étudiant en Pré-MSc Informatique chez Epitech Rennes, je progresse à travers des projets collectifs et personnels. Java, Symfony, bases de données, interfaces web ou conteneurisation : j’apprends à relier les différentes parties d’une application.</p><h2>Apprendre en construisant.</h2><p>Je ne me limite plus à la présentation d’une page. Je travaille aussi la logique métier, l’organisation du code, la persistance des données et la qualité. Mes projets me permettent de mettre ces notions à l’épreuve.</p><p>PILOTIS en est un exemple : les difficultés de suivi des stocks et des achats vécues en restauration deviennent le point de départ d’un projet Full Stack.</p><div class="actions"><a class="button" href="{prefix}html/projets.html">Voir les projets</a><a class="button button-quiet" href="{prefix}assets/cv-jean-philippe-perrin.pdf">Consulter mon CV (PDF)</a></div><p class="small-note">CV disponible au format PDF, consultable et téléchargeable.</p></div></section><section class="section wrap"><div class="section-title"><div><p class="eyebrow">Ce que je veux apporter</p><h2>Une technique au service de l’usage.</h2></div></div><div class="values-grid"><article data-reveal><h3>Le regard métier</h3><p>Comprendre les contraintes d’une équipe et le contexte dans lequel une solution sera utilisée.</p></article><article data-reveal><h3>La rigueur professionnelle</h3><p>Prendre ses responsabilités, documenter et travailler avec un objectif clair.</p></article><article data-reveal><h3>La curiosité technique</h3><p>Explorer plusieurs technologies, comprendre leurs rôles et progresser par la pratique.</p></article></div></section>{cta(prefix)}'''

def experience(prefix):
 return heading('Expérience','Un nouveau métier.<br>Des réflexes déjà ancrés.','Mon parcours opérationnel nourrit ma façon d’aborder les projets : écouter, organiser, anticiper et tenir compte des contraintes réelles.')+f'''<div class="wrap experience-layout section-top"><aside class="experience-note"><p class="eyebrow">Le fil conducteur</p><h2>Faire le lien entre<br>besoin et solution.</h2><p>Du terrain à Epitech, je garde une même attention à la fiabilité et à l’expérience des personnes.</p><a class="text-link" href="{prefix}html/competences.html">Le socle technique actuel</a></aside><div class="timeline"><article data-reveal><p class="eyebrow">Aujourd’hui · Epitech Rennes</p><h2>Développement & projets informatiques</h2><p>Pré-MSc Informatique : programmation orientée objet, développement web, données et projets en équipe. En parallèle, je développe mes propres projets pour approfondir l’architecture, l’UX et l’automatisation.</p><a class="text-link" href="{prefix}html/projets.html">Voir les mises en pratique</a></article><article data-reveal><p class="eyebrow">2022 – 2025 · Beelat Agency / Catherine & Co</p><h2>Management opérationnel & événementiel</h2><p>Coordination d’opérations et logistique événementielle en Provence-Alpes-Côte d’Azur. Préparation des ressources, respect des délais et adaptation aux imprévus.</p><p class="transfer">Ce que j’en garde : des priorités claires, la coordination et le sens des responsabilités.</p></article><article data-reveal><p class="eyebrow">Hôtellerie & restauration</p><h2>Achats, approvisionnements & stocks</h2><p>Suivi des commandes, relation fournisseurs, réception et contrôle des livraisons, inventaires et analyse des écarts. Une expérience concrète des coûts, des flux et de la continuité d’activité.</p><p class="transfer">Ce que j’en fais : concevoir des outils métier à partir de situations vécues, comme PILOTIS.</p></article><article data-reveal><p class="eyebrow">Plus de dix ans de pratique professionnelle</p><h2>Service, exigence & travail collectif</h2><p>Des environnements où la qualité du service dépend de l’attention aux détails et de la coopération. Des habitudes que je transpose dans ma nouvelle carrière.</p><p class="transfer">Ce que j’apporte : maturité professionnelle, adaptabilité et engagement.</p></article></div></div>{cta(prefix)}'''

def skills(prefix):
 groups=[('Développer la logique','Java · PHP · Symfony · Spring Boot','POO, interfaces, génériques, design patterns, réflexion et annotations. Développement backend et organisation de la logique métier.','ORPHEUS (Java / Godot) & Jobboard','metroidvania'),('Concevoir les interfaces','HTML · CSS · JavaScript · TypeScript','Interfaces responsive, HTML sémantique et UX. Mise en pratique avec Astro, React / Next.js et les outils de leur environnement.','Site de praticienne','site-praticienne'),('Structurer les données','PostgreSQL · JPA / Hibernate · Flyway','Modélisation, persistance et évolution du schéma de données. Relier les informations aux besoins d’une application.','PILOTIS','pilotis'),('Faire fonctionner ensemble','Docker · Git · GitHub · Linux','Environnements de développement, conteneurisation, collaboration et documentation. Comprendre les dépendances entre services.','Popeye','popeye'),('Vérifier & améliorer','JUnit · Mockito · Astro Check · Prettier','Tests, débogage et vérifications de qualité selon les projets. Rendre un code plus lisible, maintenable et compréhensible.','Mes projets techniques','jobboard'),('Explorer de nouveaux usages','Data / BI · IA · Automatisation','Domaines d’exploration nourris par mon expérience métier. Cadrer les usages et les limites avant d’élargir une solution.','ORPHEUS AI & Smart Fridge','orpheus')]
 content=heading('Compétences','Un socle plus large.<br>Des preuves dans les projets.','Je développe un profil polyvalent : comprendre les usages, concevoir une interface, structurer les données et faire fonctionner les différentes parties d’une application.')
 content+='<div class="wrap section-top"><div class="skills-grid">'
 for title,stack,desc,link,slug in groups:
  content+=f'<article class="skill-block" data-reveal><h2>{title}</h2><p class="skill-stack">{stack}</p><p>{desc}</p><a class="text-link" href="{prefix}html/projet-{slug}.html">{link}</a></article>'
 return content+f'</div><p class="skills-footnote">Ces technologies reflètent mes apprentissages et mes mises en pratique. Leur niveau dépend du projet ; mes fiches précisent ce qui est réalisé, en développement ou envisagé.</p></div>{cta(prefix)}'

def projects(prefix):
 return heading('Projets','Des idées.<br>Du code. <em>Des usages.</em>','Des projets pédagogiques et personnels pour explorer le développement, les données, l’infrastructure et la conception de solutions métier.')+f'''<section class="wrap section-top" aria-label="Catalogue des projets"><div class="project-filters" data-project-filters hidden><span>Explorer par domaine</span><div class="filter-buttons">{''.join(f'<button type="button" data-project-filter="{key}" aria-pressed="{str(key=="all").lower()}">{label}</button>' for key,label in [('all','Tous'),('web','Web & Full Stack'),('logiciel','Logiciel'),('infra','DevOps'),('reseau','Réseaux'),('metier','Métier'),('ia','IA')])}</div></div><p class="filter-status" data-filter-status role="status" aria-live="polite">{len(PROJECTS)} projets à découvrir</p><div class="projects-grid">{''.join(project_card(p,prefix,2) for p in PROJECTS)}</div></section>{cta(prefix)}'''

def piscine(prefix):
 return heading('Piscine Epitech','Trois domaines.<br>Un socle qui se construit.','Les piscines sont des périodes de pratique intensive : des exercices pour explorer le Web, Java et les systèmes, puis réutiliser ces acquis dans mes projets.') + f'<section class="wrap section-top" aria-label="Les trois piscines Epitech"><div class="projects-grid">'+''.join(project_card(p,prefix,2,pool=True) for p in POOLS)+f'</div></section>{cta(prefix)}'

def case(p,prefix,pool=False):
 if not pool and p["slug"] == "atlas-it-lab":
  from atlas_case import atlas_case
  return atlas_case(prefix)
 if not pool and p["slug"] == "cloud-lab":
  from cloud_lab_case import cloud_lab_case
  return cloud_lab_case(prefix)
 if not pool and p["slug"] == "orpheus":
  from orpheus_case import orpheus_case
  return orpheus_case(prefix)
 if not pool and p["slug"] == "metroidvania":
  from game_case import game_case
  return game_case(prefix)
 if not pool and p["slug"] == "pilotis":
  from pilotis_case import pilotis_case
  return pilotis_case(prefix)
 if not pool and p["slug"] == "jobboard":
  from jobboard_case import jobboard_case
  return jobboard_case(prefix)
 if not pool and p["slug"] == "chocolatine":
  from chocolatine_case import chocolatine_case
  return chocolatine_case(prefix)
 if not pool and p["slug"] == "site-praticienne":
  from praticienne_case import praticienne_case
  return praticienne_case(prefix)
 if not pool and p["slug"] == "smart-fridge":
  from smartfridge_case import smartfridge_case
  return smartfridge_case(prefix)
 if not pool and p["slug"] == "popeye":
  from popeye_case import popeye_case
  return popeye_case(prefix)
 link=f'<a class="button button-quiet" href="{p["repo"]}">Consulter le dépôt GitHub</a>' if p['repo'] else f'<a class="button button-quiet" href="{prefix}html/contact.html">Échanger sur ce projet</a>'
 back = 'piscine-epitech' if pool else 'projets'
 back_label = 'Toutes les piscines' if pool else 'Tous les projets'
 if pool or (not p['repo'] and p['slug'] in ('popeye','chocolatine','jobboard')):
  link = '<a class="text-link" href="#repositories-title">Explorer les dépôts des journées</a>' if pool else '<p class="small-note">Démonstration en préparation. Le code source reste privé pour le moment.</p>'
 if p.get('demo'): link = demo_button(p)
 return f'''<header class="case-heading wrap"><a class="back-link" href="{prefix}html/{back}.html">{back_label}</a><p class="eyebrow">{p['label']}</p><h1>{p['name']}</h1><p class="lead">{p['title']}</p><div class="case-meta"><span class="project-state">{p['state']}</span>{tags(p['stack'])}</div></header><div class="wrap case-cover">{art(p,prefix,True)}</div><section class="wrap case-body section-top"><div><p class="eyebrow">Le point de départ</p><h2>Un besoin à comprendre.</h2><p>{p['need']}</p><div class="actions">{link}</div></div><div class="case-sections"><article data-reveal><h2>Le travail engagé</h2><ul class="content-list">{''.join('<li>'+item+'</li>' for item in p['work'])}</ul></article><article data-reveal><h2>Ce que ce projet m’apporte</h2><p>{p['lesson']}</p></article><article data-reveal><h2>La prochaine étape</h2><p>{p['next']}</p></article></div></section>{repositories(p,prefix,pool)}{cta(prefix)}'''

def contact(prefix):
 return heading('Contact','Une opportunité ?<br><em>Parlons-en.</em>','Développement web ou logiciel, DevOps, data ou projet métier : je souhaite rejoindre une équipe où apprendre, contribuer et construire des solutions concrètes.')+f'''<section class="wrap contact-layout section-top"><div class="contact-info"><h2>Échangeons directement.</h2><dl class="contact-details"><div><dt>E-mail</dt><dd><a href="mailto:{EMAIL}">{EMAIL}</a></dd></div><div><dt>Téléphone</dt><dd><a href="tel:+33680132515">+33 6 80 13 25 15</a></dd></div><div><dt>Localisation</dt><dd>Rennes · Bretagne<br>Mobilité à étudier selon l’opportunité</dd></div></dl><div class="availability"><p class="eyebrow">Recherche d’alternance</p><p><strong>À partir de janvier 2027</strong><br>3 semaines en entreprise<br>1 semaine en formation</p><p>Pré-MSc Informatique · Epitech Rennes</p></div><div class="social-links"><a class="text-link" href="{LINKEDIN}">Mon profil LinkedIn</a><a class="text-link" href="{GITHUB}">Mon GitHub</a></div></div><form class="contact-form" action="mailto:{EMAIL}" method="post" enctype="text/plain" data-contact-form data-recipient="{EMAIL}"><h2>Ou laissez-moi un message.</h2><p class="form-intro">Remplissez les champs puis préparez votre e-mail. Votre messagerie s’ouvrira avec le message renseigné ; vous devrez ensuite l’envoyer. Les champs marqués d’un astérisque sont obligatoires.</p><div class="form-row"><div class="field"><label for="name">Votre nom <span aria-hidden="true">*</span></label><input id="name" name="name" autocomplete="name" required maxlength="120"></div><div class="field"><label for="company">Entreprise <span class="optional">(facultatif)</span></label><input id="company" name="company" autocomplete="organization" maxlength="160"></div></div><div class="field"><label for="email">Votre e-mail <span aria-hidden="true">*</span></label><input id="email" name="email" type="email" autocomplete="email" required maxlength="254"></div><div class="field"><label for="subject">Objet <span aria-hidden="true">*</span></label><select id="subject" name="subject" required><option value="">Sélectionnez un sujet</option><option>Opportunité d’alternance</option><option>Échange sur un projet</option><option>Autre prise de contact</option></select></div><div class="field"><label for="message">Votre message <span aria-hidden="true">*</span></label><textarea id="message" name="message" rows="6" required minlength="10" maxlength="2000" aria-describedby="message-help"></textarea><p id="message-help" class="field-help">Présentez votre opportunité ou votre question en quelques mots (2 000 caractères maximum).</p></div><p class="privacy-note">Le message est préparé sur votre appareil, sans service d’envoi tiers. Vous pouvez aussi utiliser le lien e-mail direct.</p><button class="button" type="submit">Préparer mon e-mail</button><p class="form-status" role="status" aria-live="polite" data-form-status></p><noscript><p>Le formulaire utilise votre messagerie. Vous pouvez aussi utiliser le lien e-mail direct.</p></noscript></form></section>'''

BUILDERS={'index':home,'a-propos':about,'experience':experience,'competences':skills,'projets':projects,'piscine-epitech':piscine,'contact':contact}
DESCRIPTIONS={
 'index':'Jean-Philippe Perrin, développeur web et logiciel en formation à Epitech Rennes. Découvrez mes projets Java, web, DevOps et cloud, mon parcours et mon CV.',
 'a-propos':'Du terrain à la technologie : le parcours de Jean-Philippe Perrin, étudiant en Pré-MSc Informatique chez Epitech Rennes.',
 'experience':'Une expérience en hôtellerie, restauration et événementiel au service du développement de solutions utiles.',
 'competences':'Java, Symfony, Spring Boot, TypeScript, PostgreSQL, Docker : les compétences mises en pratique dans mes projets.',
 'projets':'ATLAS IT LAB, Jobboard, PILOTIS, site de praticienne, Java/LibGDX, Popeye, Chocolatine, ORPHEUS AI, Smart Fridge et Personal Cloud Lab Azure : découvrez mes projets.',
 'piscine-epitech':'Piscine Web, Java et SysAdmin : mes apprentissages et exercices Epitech, avec leurs dépôts GitHub publics.',
 'contact':'Contactez Jean-Philippe Perrin pour une alternance ou un échange professionnel : formulaire, e-mail et téléphone.'}
for key,builder in BUILDERS.items():
 if key == 'index': continue
 title=dict(NAV)[key] if key!='index' else 'Développement web & logiciel'
 (ROOT/'html'/f'{key}.html').write_text(shell(key,title,DESCRIPTIONS[key],builder('../')),encoding='utf-8')
(ROOT/'index.html').write_text(shell('index','Développement web & logiciel',DESCRIPTIONS['index'],home(''),prefix=''),encoding='utf-8')
for p in PROJECTS:
 key='projet-'+p['slug']
 (ROOT/'html'/f'{key}.html').write_text(shell('projets',p['name'],p['description'],case(p,'../'),canonical=f'https://jpperrin25.github.io/html/{key}.html'),encoding='utf-8')
for p in POOLS:
 key='piscine-'+p['slug']
 (ROOT/'html'/f'{key}.html').write_text(shell('piscine-epitech',p['name'],p['description'],case(p,'../',pool=True),canonical=f'https://jpperrin25.github.io/html/{key}.html'),encoding='utf-8')
compat=heading('Contact professionnel','Une nouvelle page<br>pour nous rencontrer.','Le formulaire de réservation a laissé place au contact professionnel.')+'<div class="wrap compatibility"><a class="button" href="contact.html">Accéder au formulaire de contact</a></div>'
(ROOT/'html/reservation.html').write_text(shell('contact','Contact professionnel','Retrouvez le formulaire de contact professionnel de Jean-Philippe Perrin.',compat,canonical='https://jpperrin25.github.io/html/contact.html'),encoding='utf-8')
write_index_files(ROOT)
print(f'Generated {len(BUILDERS)+len(PROJECTS)+len(POOLS)+1} HTML documents.')

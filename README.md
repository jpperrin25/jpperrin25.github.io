# Portfolio — Jean-Philippe Perrin · V4

Site statique HTML, CSS et JavaScript, publié sur https://jpperrin25.github.io/.
L’accueil est `index.html` à la racine ; les autres pages sont dans `html/`.

## Organisation

- `assets/` : CV PDF, identité visuelle et illustrations utilisées.
- `css/site.css` : styles partagés ; `css/v4.css` : compositions et animations V4.
- `script.js`, `js/` : navigation, filtres, formulaire mailto et mouvements.
- `scripts/build_site.py` : génération des 19 pages.
- `scripts/v4_components.py` : compositions propres aux pages V4.
- `scripts/popeye_case.py` : étude de cas Popeye.
- `scripts/check_site.py`, `tests/` : vérifications de liens, structure et comportements.

## Générer et vérifier

```sh
python3 -B scripts/build_site.py
python3 scripts/check_site.py
node --test tests/*.test.mjs
python3 -m http.server 8774
```

La génération ne crée pas de copie de l’accueil dans `html/`. `html/reservation.html`
conserve une page de compatibilité vers le contact pour les anciens liens.
Le formulaire prépare un mail via la messagerie du visiteur, sans Formspree.
La pause globale et la préférence système de réduction des mouvements sont prises en compte.

## Popeye

Étude de cas du projet Epitech réalisé en solo : contexte, architecture, ingénierie,
validation et liens vers le dépôt personnel public https://github.com/jpperrin25/popeye.
Les durées affichées reprennent les essais documentés du 4 décembre 2026 ;
le protocole et les limites sont consultables sur la page.

## Archives

Les ressources historiques et documents inutilisés ont été exportés hors du
portfolio dans l’archive `portfolio-v4-archives-2026-12-09.zip`.
Elle contient l’inventaire des fichiers retirés et une sauvegarde de la version
locale avant cette intervention. L’historique `.git` reste dans le dossier du projet.

## Visuels HD et captures Popeye — 9 décembre 2026

Les visuels PILOTIS et praticienne ont été reproduits en meilleure définition à partir des originaux (1672 × 941 et 1536 × 1024). Les anciens JPEG 480 px sont archivés hors du projet. Les cadres CSS existants sont conservés. Le visuel PILOTIS spécifique à l’accueil reste inchangé.

Les deux captures Popeye proviennent des vraies interfaces exécutées dans une instance locale isolée, avec 20 votes fictifs préparés pour la capture Result. Leur affichage n’est pas une preuve de performance du système. La galerie s’agrandit dans un dialogue natif accessible au clavier. Le parcours des services et la profondeur des captures respectent la pause globale et la préférence système.

## Smart Fridge — étude de cas éditoriale

La fiche utilise `scripts/smartfridge_case.py` et `js/smartfridge.js`. Le visuel est présenté intégralement, sans découpe. Un fil de lecture suit les quatre chapitres ; les trois axes d’analyse et les scénarios de test sont dépliables nativement. L’animation de transmission est un schéma pédagogique, pas une mesure en direct.

Contenu recoupé avec le dépôt public `jpperrin25/smart-fridge` (README, cadrage, roadmap, périmètre du prototype) et les décisions de cadrage/pilotage Notion du 9 novembre 2026. La collaboration à deux est documentée ; aucun propriétaire exclusif de livrable n’est inventé. Les 40 h et 25–60 € sont des estimations historiques de planification. Les recherches, le banc et le Go/No-Go ne sont pas présentés comme achevés.

### Gantt V2 et environnement de travail

La fiche présente le rendu intégral A1:PO68 du Gantt V2 dans `assets/projects/smart-fridge/gantt-v2-complet.png` (17469 × 2213 pixels). Le classeur source reste inchangé. Le lecteur propose vue complète et taille réelle, avec défilement dans les deux sens et téléchargement de l’image. La projection conditionnelle vers 2027 est identifiée.

Le ticketing a été recoupé avec Linear : 37 tâches issues du Gantt et un ticket de configuration du workflow. AGENTS.md est présenté comme un cadre d’instructions ; le double push est exécuté par `.githooks/post-commit`, vérifié dans le dépôt local et dans les notes Notion. La mise en place d’un commit automatique déclenché par ticket reste une évolution future, sans confusion avec le hook existant.

### Smart Fridge — livraison finale

La fiche présente la recherche documentaire, le pilotage et le retour d’expérience du binôme. Elle distingue les documents produits des phases industrielles planifiées. Les tickets Linear nécessitent les droits de l’espace. La soutenance originale (19 diapositives) est consultable en visionneuse locale, PDF ou PowerPoint, sans transfert à un service externe. Le Gantt V2 illustré est explicitement une archive ; le lien pointe vers le classeur final. Le site de restitution public est https://jpperrin25.github.io/Smart-Fridge-Website/.

Cloud Lab : trois parcours prospectifs dans la scène Three.js (PILOTIS, Praticienne, ORPHEUS). Les étiquettes, composants visibles et explications se mettent à jour ; les projections sont distinguées du socle documenté. Aucun déploiement Azure n’est exécuté par cette page.

## ATLAS IT LAB — étude de cas systèmes et réseaux

La fiche présente le laboratoire pédagogique hybride validé le 31/12/2026 : trois VM Debian opérationnelles et trois FRESH indépendantes (déploiement et rejeu idempotent validés), réseau isolé, Ansible idempotent, restauration Restic locale/Azure et MCP privé en lecture seule. La topologie SVG est schématique et anonymisée. Elle ne contient pas d’adresse réseau réelle, jeton, identifiant de tunnel ou données personnelles. Le code et les preuves publiques sont dans le dépôt ATLAS IT LAB.

### Visualisation hybride et simulations d’incident

La fiche ATLAS comporte une carte Three.js locale avec contrôle de la vue, un repli statique SVG et quatre parcours (nominal, HTTP, DNS, Restic). Le modèle `js/atlas-model.js` contient uniquement des états fictifs et des étapes de diagnostic ; aucune commande ni requête au lab réel. Les parcours restent utilisables sans rendu 3D. Le visuel de couverture actuel est une illustration originale générée de style néoclassique méditerranéen, harmonisée avec les autres couvertures du portfolio (marbre, or et vert olive), exportée en WebP 1536 × 1024. La première illustration isométrique et son générateur sont conservés comme archive ; les cartes pédagogiques restent anonymisées.

## ORPHEUS — Néréide-7 / Lost Signal V2 alpha

La fiche personnelle présente la refonte Godot 4.8, GDScript et Compatibility,
distincte de la V1 Epitech conçue en binôme sur Java / LibGDX. Les neuf captures
de 1280 × 720 proviennent du viewport réellement exécuté le 1er janvier 2027 sur
l'alpha locale ; elles ne sont pas des recompositions Web. La carte correspond à un état de progression préparé pour la capture, pas une partie humaine enregistrée sans interruption. Le visuel partagé dans
le catalogue et le bandeau est un recadrage 3:2 de la salle A01, explicitement
identifié comme tel. La feuille de style spécifique n'affecte pas les autres fiches.

La recette automatisée du projet de jeu a validé 103 assertions moteur, 5 tests
du graphe et 5 contrôles des ressources. Cela ne remplace ni une recette humaine
complète de gameplay, ni un benchmark de performances. Aucune exécution du jeu
n'est requise pour naviguer dans le portfolio.

Pour renouveler les captures à partir d'une véritable exécution du jeu :

```sh
python3 scripts/sync_orpheus_v2_captures.py /chemin/vers/ORPHEUS-V2/v2/screenshots
python3 -B scripts/build_site.py
python3 -B scripts/check_site.py
python3 -B scripts/check_seo.py
node --test tests/*.test.mjs
```

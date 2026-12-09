# Portfolio V3.7 — Jean-Philippe Perrin

Portfolio statique multipage, direction « Olive profond ». HTML sémantique, CSS partagé, JavaScript natif et amélioration progressive. Compatible avec GitHub Pages sans compilation au déploiement.

## Prévisualiser

Depuis ce dossier :

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Ouvrir http://127.0.0.1:8765/ dans un navigateur. Utiliser un serveur local plutôt que file:// pour charger les modules JavaScript.

## Modifier le contenu

- `scripts/build_site.py` : contenu des pages et fiches projets, structure et navigation partagées.
- `css/site.css` : styles actifs de toutes les pages et points de rupture.
- `script.js` : menu, filtres, animations et formulaire.
- `js/motion.js` : apparitions, transitions d’arrivée et respect du mouvement réduit.
- `assets/projects/` : illustrations récupérées des publications LinkedIn du propriétaire.

Après modification du contenu :

```bash
python3 scripts/build_site.py
python3 scripts/check_site.py
node tests/motion.test.mjs
```

Les fichiers HTML générés sont suivis et servis directement. Le script génère l’accueil à la racine ainsi qu’à `html/index.html` pour préserver les liens V2. Les pages séparées À propos, Expérience, Compétences, Projets et Contact sont conservées. Sept projets ont une fiche dédiée.

Les anciennes feuilles CSS et illustrations V2 sont préservées à titre historique ; aucune page V3 ne les charge. La feuille active est `css/site.css`.

## Contact

Le formulaire prépare un lien mailto vers jean-philippe1.perrin@epitech.eu avec le nom, l’entreprise facultative, l’e-mail, l’objet et le message saisis. Il ouvre la messagerie du visiteur, qui doit effectuer l’envoi. Aucun service tiers, aucune requête réseau de soumission et aucune confirmation de livraison ne sont utilisés. La saisie reste présente après préparation du mail. Sans JavaScript, le formulaire dispose d’une action mailto native ; le lien direct reste disponible.

Vérifier la préparation du message : `node tests/contact.test.mjs`.

## Qualité

Voir `docs/verification-v3.md` pour les outils, résultats et limites. Les tests ne nécessitent aucune dépendance npm. Pour revalider la syntaxe, utiliser une version actuelle du Nu HTML Checker :

```bash
java -jar /chemin/vers/vnu.jar --format json index.html html/
java -jar /chemin/vers/vnu.jar --css --format json css/site.css
```

## Publication — étape distincte

Destination prévue : https://jpperrin25.github.io/ et dépôt https://github.com/jpperrin25/jpperrin25.github.io.

Attention : les remotes du dossier V2 pointent encore vers les anciens dépôts Epitech et personnel. Ils n’ont pas été modifiés. Vérifier la branche et la configuration GitHub Pages du dépôt de destination avant tout push. Aucun commit ni push automatique n’est effectué par le générateur.

## Sources éditoriales et médias

Profil et publications LinkedIn consultés le 3 décembre 2026 : https://www.linkedin.com/in/jean-philippe-perrin-28353a93/ ; README des projets locaux. Les visuels conceptuels sont explicitement nommés. Les projets en développement ou en conception ne sont pas présentés comme des produits livrés.

Les coordonnées, le portrait et le CV sont repris de la V2. Le CV courant est le PDF socle fourni le 4 décembre, copié sans modification dans assets/cv-jean-philippe-perrin.pdf. Le lien du site pointe vers ce PDF ; les anciennes images de CV ne sont plus utilisées.


## Racine GitHub Pages et médias V3.3

Le dossier de publication doit contenir `index.html`, `html/`, `css/`, `js/`, `assets/` et `script.js`. L’accueil racine est une vraie page HTML, sans meta refresh ni script de redirection. Tous les liens Accueil mènent à cette racine. `html/index.html` reste une copie de compatibilité et ne sert pas de destination de redirection. Les sous-pages restent dans `html/` et utilisent `../` pour leurs ressources.

Le logo fourni est conservé dans `assets/logo-avalon.jpg` ; le CSS l’adapte au fond olive sans modifier son fichier d’origine. Les trois nouveaux visuels illustratifs (Jobboard, Popeye, Smart Fridge) complètent les visuels LinkedIn. Leur direction artistique est tirée de « Préparer posts LinkedIn percutants » : olive, or, marbre, univers propre au projet, sans scène générique d’ordinateur.


## Ajustements V3.4

Le lien visible vers Formspree est retiré. Le point d’envoi existant et la confirmation AJAX sont conservés selon le choix utilisateur : le bouton envoie depuis le site, sans ouvrir de messagerie. Les liens directs e-mail et téléphone restent des alternatives distinctes. La réception réelle et l’adresse destinataire configurée côté Formspree restent à vérifier par un test avant publication.

Les anciens styles de schémas sont limités aux anciens blocs div, pour ne plus affecter les nouvelles figures illustrées. Les sept fiches ont un cadre identique, et les illustrations existantes sont contenues sans déformation ni coupe de leur contenu. Les trois nouveaux fichiers image ne sont pas modifiés.


## Illustrations horizontales V3.5

Les images carrées du jeu 2D et d’ORPHEUS sont conservées dans les assets historiques. Deux variantes horizontales 1536 × 1024 sont produites avec ImageGen en prenant chaque original comme cible d’édition, puis intégrées comme `assets/projects/metroidvania-v35.webp` et `assets/projects/orpheus-v35.webp`. Leurs cadres et leur mode d’affichage correspondent à Jobboard, Popeye et Smart Fridge. Aucun changement aux effets de cette version.


## Préparation V3.9 — 7 décembre 2026
Popeye et Chocolatine sont classés en DevOps. Piscine Epitech regroupe Web, Java et SysAdmin, chacune avec une fiche. Les images des cartes ouvrent leurs fiches au clavier et à la souris. Les cinq nouvelles illustrations font 1536 × 1024 pixels. Les liens publics Popeye, Chocolatine et piscines seront ajoutés après validation. Cette version reste locale jusqu’à validation de publication.


## V4 locale — 9 décembre 2026
Les sept pages principales conservent leurs routes et la palette Avalon. Nouveau module `js/v4.js`, feuille `css/v4.css` et compositions `scripts/v4_components.py` : sculpture CSS 3D, bandeaux défilants, chapitres avec visuel sticky, images en profondeur, timeline, cartes de compétences, galeries et contact.

Contrôle global de pause conservé entre les pages ; réduction système prioritaire ; animations continues suspendues hors écran et en arrière-plan. Défilement natif, liens et contenu disponibles sans JavaScript. Les captures réelles des projets restent une prochaine étape ; les visuels sont conceptuels. Pas de publication V4 avant validation.

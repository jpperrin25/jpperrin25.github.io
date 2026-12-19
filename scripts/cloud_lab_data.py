"""Sanitised editorial facts from the 19 December 2026 Cloud Lab checkpoint."""
RESOURCES=[
 ('client','01','Accès utilisateur','Navigateur / réseau autorisé','L’interface de l’application pilote est filtrée par réseau et protégée par un compte applicatif. Une adresse de sortie différente peut être refusée avant même la page de connexion.'),
 ('ingress','02','Entrée HTTPS','Ingress Container Apps','L’ingress est externe au sens d’Azure, avec restrictions IP et trafic non sécurisé désactivé. Le filtre réseau et l’authentification applicative répondent à deux questions différentes : depuis où entrer, puis sous quel compte.'),
 ('app','03','Application web & API','Azure Container Apps / Consumption','L’interface et l’API s’exécutent dans une même application conteneurisée. La révision prête observée le 19 décembre utilise une image épinglée ; son échelle est réglée de zéro à une réplique. Le code tourne ici, les données durables restent ailleurs.'),
 ('sql','04','Données métier','PostgreSQL 16 / Flexible Server','Le serveur managé conserve la base et le schéma propres à l’application pilote. Le parcours cloud testé utilise le VNet, le DNS privé, un Private Endpoint approuvé et TLS. Stockage observé : 32 Gio ; sauvegardes Azure : sept jours.'),
 ('blob','05','Documents privés','Azure Blob / Standard LRS','Quatre conteneurs documentaires séparent deux collections de documents, les imports et les sauvegardes. HTTPS est obligatoire, l’anonymat et Shared Key sont interdits, le réseau est refusé par défaut. L’accès combine un chemin autorisé et un rôle de données.'),
 ('registry','06','Registre d’images','Azure Container Registry / Basic','ACR privé conserve les images Docker. Le compte administrateur du registre et le pull anonyme sont désactivés dans le relevé. Les identités prévues utilisent un droit AcrPull ciblé. Le digest identifie l’artefact exact à déployer.'),
 ('identity','07','Identités & permissions','Entra / identités managées / RBAC','Les identités d’exécution évitent de transmettre une clé du registre à l’application. Les rôles Azure, les droits Blob, les comptes SQL et le login web restent distincts. Avoir accès à une ressource dans le portail ne donne pas accès à son contenu.'),
 ('admin','08','Administration','Azure Cloud Shell / plan de gestion','Les contrôles passent par l’inventaire, les révisions, les répliques et les journaux d’exécution. Une console exec exige une réplique active. Les opérations SQL autorisées utilisent le compte Migrator, sans donner ce compte à l’application ou au worker.'),
 ('jobs','09','Agent & worker','Sept Container Apps Jobs manuels','Une Container App sert un service ; un Job exécute un processus borné qui se termine. Des images, lectures Blob, fixtures agent et sondes ont été testées. Un statut Succeeded n’est pas une preuve de exploitation autonome ni d’accès de service permanent.'),
 ('mcp','10','Serveur MCP interne','Container App séparée / recette','Le MCP est déployé avec ingress interne et une image conçue pour l’appel machine-à-machine Entra. Sa projection SQL est limitée par conception. Les sondes réussies ne valident pas encore un accès SQL durable Agent → MCP → PostgreSQL.')
]
JOBS=[
 ('Réseau SQL','DNS · TCP · TLS','Recette privée réussie','Vérifie le chemin réseau, pas les données métier.'),
 ('Image applicative','Démarrage & artefact','Job de recette présent','Le provisionnement du job ne prouve pas une exécution.'),
 ('Image worker','Démarrage · lecture Blob','Exécution réussie','Ne couvre ni écriture SQL, ni envoi, ni ordonnanceur.'),
 ('Worker dry-run','Simulation','Job manuel présent','Une simulation ne démontre pas une exécution réelle sur les données du service.'),
 ('Worker readiness','Chemin du worker','Exécution réussie le 15/12','Les permissions durables d’écriture et d’envoi restent ouvertes.'),
 ('Agent fixture','Données fictives','Exécution réussie le 15/12','Valide un jeu de données fictif, pas une exploitation autonome réelle.'),
 ('MCP check','Sonde du service privé','Deux exécutions réussies le 15/12','Ne démontre pas la persistance du rôle SQL de service.')
]

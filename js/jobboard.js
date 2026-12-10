/** Explanatory role paths. No requests are sent to the deployed application. */
export function initJobboard() {
  const controls = document.querySelector('[data-jb-controls]');
  if (!controls) return;
  const paths = {
    candidate: ['Postuler à une offre','POST /job/{id}/apply','Le rôle utilisateur est requis. Le contrôleur vérifie le jeton CSRF de l’action.','JobService vérifie la présence d’une candidature existante et le rattachement de l’offre à l’entreprise.','Une Application relie l’utilisateur, l’offre et l’entreprise, avec une date de création. Le repository persiste puis valide l’écriture.','Informer du résultat.','La fiche de l’offre est rendue avec un message de confirmation, de doublon ou d’erreur selon le résultat.'],
    company: ['Publier une offre','GET /job/new → POST /job/new','Le rôle entreprise est requis ; le compte doit être rattaché à une entreprise. Le formulaire JobType reçoit et valide les données.','JobService crée une offre rattachée à l’entreprise du compte connecté. Le contrôleur transmet le formulaire validé au repository.','JobRepository enregistre la nouvelle offre et sa relation avec Company dans PostgreSQL via Doctrine.','Retrouver l’offre dans la liste.','Après succès, un message de confirmation est ajouté et le navigateur est redirigé vers la liste des offres.'],
    admin: ['Gérer la plateforme','Routes /admin','AdminController requiert ROLE_ADMIN. Les actions disposent de leurs contrôles de formulaire ou de jeton selon le parcours.','Selon l’action, les contrôleurs s’appuient sur les services et repositories pour gérer les utilisateurs et les données de la plateforme.','User, Company, Job et Application sont accessibles par leurs repositories Doctrine. Les relations structurent les opérations.','Rendre une vue de gestion.','Twig affiche le résultat ou le formulaire de gestion selon l’action. Ce parcours résume le code ; il n’a pas été exécuté sur la démo pour ces captures.'],
  };
  controls.hidden = false;
  controls.addEventListener('click', event => {
    const button = event.target.closest('[data-jb-role]');
    const values = paths[button?.dataset.jbRole];
    if (!values) return;
    controls.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed',String(item===button)));
    ['action','route','access','rules','data','response','result'].forEach((key,i) => {
      document.querySelector(`[data-jb-${key}]`).textContent = values[i];
    });
  });
}

/** Concept demonstrator: isolated fictional scenarios, no PILOTIS backend. */
export function initPilotis() {
  const lab = document.querySelector('[data-pl-lab]');
  if (!lab) return;
  const controls = document.querySelector('[data-pl-controls]');
  const flat = document.querySelector('[data-pl-flat]');
  const scenarios = {
    initial: [5000,3000,2000,'Lire avant d’agir.','L’employé demande une quantité pour le bar. La stratégie configurée détermine les réserves à prélever, sans lui demander de choisir leur origine.','Aucun mouvement simulé. Le stock global est de 10 000 ml.','La somme des trois zones, pour un seul produit.'],
    delivery: [7000,3000,2000,'Une entrée augmente le global.','Une réception fictive de 2 L est validée en réserve principale. La quantité réellement reçue augmente le stock de cette zone.','RÉCEPTION · réserve principale +2 000 ml · global +2 000 ml.','La livraison fait entrer 2 L dans l’établissement.'],
    transfer: [0,2000,8000,'Prélever selon les priorités.','La demande de 6 L pour le bar est répartie automatiquement : 5 L depuis la réserve principale, puis 1 L depuis la secondaire.','TRANSFERT · réserve principale −5 000 ml · secondaire −1 000 ml · bar +6 000 ml.','Le transfert conserve le stock global : 10 L avant et après.'],
    loss: [5000,3000,1500,'Tracer la perte, pas un transfert.','Une perte fictive de 50 cl est déclarée au bar. Elle diminue la zone concernée et le stock global ; son motif doit être conservé.','PERTE · bar −500 ml · global −500 ml · motif de démonstration : renversé.','La perte fait sortir 0,5 L du stock global.'],
  };
  controls.hidden = false;
  flat.hidden = false;
  controls.addEventListener('click', event => {
    const button = event.target.closest('[data-pl-scenario]');
    const values = scenarios[button?.dataset.plScenario];
    if (!values) return;
    controls.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed',String(item===button)));
    lab.dataset.state = button.dataset.plScenario;
    ['main','secondary','bar'].forEach((key,i) => {document.querySelector(`[data-pl-${key}]`).textContent = `${new Intl.NumberFormat('fr-FR').format(values[i]/1000)} L`;});
    document.querySelector('[data-pl-total]').textContent = `${new Intl.NumberFormat('fr-FR').format((values[0]+values[1]+values[2])/1000)} L`;
    ['title','description','journal','principle'].forEach((key,i) => {document.querySelector(`[data-pl-${key}]`).textContent = values[i+3];});
  });
  flat.addEventListener('click', () => {
    const active = flat.getAttribute('aria-pressed') !== 'true';
    flat.setAttribute('aria-pressed',String(active));
    lab.classList.toggle('is-flat',active);
    flat.textContent = active ? 'Voir en volume' : 'Voir à plat';
  });
  const periods = document.querySelector('[data-pl-period-controls]');
  periods.hidden = false;
  periods.addEventListener('click', event => {
    const button = event.target.closest('[data-pl-period]');
    if (!button) return;
    const month = button.dataset.plPeriod === 'month';
    periods.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed',String(item===button)));
    document.querySelector('[data-pl-purchases]').textContent = month ? '7 540 €' : '2 160 €';
    document.querySelector('[data-pl-losses]').textContent = month ? '286 €' : '84 €';
    document.querySelector('[data-pl-budget]').textContent = month ? 'Budget illustratif : 10 000 €' : 'Budget illustratif : 3 000 €';
    document.querySelector('[data-pl-budget-left]').textContent = month ? '2 460 €' : '840 €';
  });
}

import { initGameCase } from './js/game.js?v=4.15';
import { initPilotis } from './js/pilotis.js?v=4.14';
import { initJobboard } from './js/jobboard.js?v=4.13';
import { initChocolatine, initChocolatineViewer } from './js/chocolatine.js?v=4.12';
import { initPraticienne } from './js/praticienne.js?v=4.9';
import { initSmartFridge } from './js/smartfridge.js?v=4.19';
import { initPopeye } from './js/popeye.js?v=4.5';
import { buildMailto } from './js/contact.js?v=3.7';
import { initMotion } from './js/motion.js?v=4.2';
import { initV4 } from './js/v4.js?v=4.6';

const motion = initMotion();
initV4(motion);
initPopeye();
initSmartFridge();
initPraticienne();
initChocolatine();
initJobboard();
initPilotis();
initGameCase();
initChocolatineViewer();

const toggle = document.querySelector('[data-menu-toggle]');
const navigation = document.querySelector('#site-navigation');
const compact = window.matchMedia('(max-width: 62rem)');

function closeMenu(returnFocus = false) {
  toggle?.setAttribute('aria-expanded', 'false');
  if (navigation && compact.matches) navigation.hidden = true;
  if (returnFocus) toggle?.focus();
}
function syncNavigation() {
  if (!toggle || !navigation) return;
  toggle.hidden = !compact.matches;
  navigation.hidden = compact.matches;
  toggle.setAttribute('aria-expanded', 'false');
}
if (toggle && navigation) {
  syncNavigation();
  compact.addEventListener('change', syncNavigation);
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    navigation.hidden = !open;
    if (open) motion.enter(navigation, { distance: -8, duration: 220 });
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') closeMenu(true);
  });
  document.addEventListener('click', event => {
    if (!navigation.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });
}

const filterGroup = document.querySelector('[data-project-filters]');
if (filterGroup) {
  filterGroup.hidden = false;
  const projects = [...document.querySelectorAll('[data-project-category]')];
  const status = document.querySelector('[data-filter-status]');
  filterGroup.addEventListener('click', event => {
    const button = event.target.closest('[data-project-filter]');
    if (!button) return;
    filterGroup.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    projects.forEach(project => {
      project.hidden = button.dataset.projectFilter !== 'all' && !project.dataset.projectCategory.split(' ').includes(button.dataset.projectFilter);
    });
    const shown = projects.filter(project => !project.hidden);
    shown.forEach((project, index) => motion.enter(project, { delay: Math.min(index, 3) * 90, distance: 26, duration: 620 }));
    const count = shown.length;
    status.textContent = `${count} projet${count > 1 ? 's' : ''} affiché${count > 1 ? 's' : ''}`;
  });
}


const form = document.querySelector('[data-contact-form]');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const field of form.querySelectorAll('[required]')) {
      field.setCustomValidity(field.value.trim() ? '' : 'Merci de compléter ce champ.');
    }
    if (!form.reportValidity()) return;
    const draft = buildMailto(form.dataset.recipient, new FormData(form));
    form.querySelector('[data-form-status]').textContent = 'Votre messagerie va s’ouvrir avec le mail préparé. Le message n’est pas encore envoyé. Si rien ne s’ouvre, utilisez le lien e-mail direct ou copiez mon adresse.';
    window.location.assign(draft);
  });
  form.addEventListener('input', event => event.target.setCustomValidity?.(''));
}

if (document.querySelector('[data-oa-root]')) {
  import('./js/orpheus.js?v=4.16.1').then(({ initOrpheus }) => initOrpheus());
}

if (document.querySelector('[data-cl-root]')) {
 import('./js/cloud-lab.js?v=4.21').then(({initCloudLab}) => initCloudLab());
}

if(document.querySelector('[data-atlas-root]')) {
 import('./js/atlas.js?v=1').then(({initAtlas})=>initAtlas());
}

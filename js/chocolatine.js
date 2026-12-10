/** Explanatory simulation only: no workflow dispatch or repository mutation. */
export function initChocolatine() {
  const system = document.querySelector('[data-ch-system]');
  const controls = document.querySelector('[data-ch-controls]');
  if (!system || !controls) return;
  controls.hidden = false;
  const descriptions = {
    success: ['Oui. Le commit peut passer à l’étape de réplication.', 'Le même commit. La même branche.'],
    build: ['Non. Les compilations échouent : les étapes suivantes et le mirroring sont ignorés.', 'Bloqué avant la réplication.'],
    test: ['Non. Le build Web passe, mais un test échoue : le lint Web et le mirroring sont ignorés.', 'Un test rouge suffit à fermer la porte.'],
  };
  const steps = [...system.querySelectorAll('[data-ch-step]')];
  controls.addEventListener('click', event => {
    const button = event.target.closest('[data-ch-scenario]');
    if (!button || !descriptions[button.dataset.chScenario]) return;
    const state = button.dataset.chScenario;
    system.dataset.scenario = state;
    controls.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    steps.forEach(step => {
      const name = step.dataset.chStep;
      let status = 'pass';
      if (state === 'build') status = name.endsWith('build') ? 'fail' : name === 'web-install' ? 'pass' : 'skip';
      if (state === 'test' && name === 'web-tests') status = 'fail';
      if (state === 'test' && name === 'web-lint') status = 'skip';
      step.dataset.status = status;
      let label = step.querySelector('[data-ch-step-result]');
      if (!label) { label = document.createElement('span'); label.dataset.chStepResult = ''; step.append(label); }
      label.textContent = {pass:'Réussi',fail:'Échec',skip:'Ignoré'}[status];
    });
    system.querySelector('[data-ch-verdict]').textContent = descriptions[state][0];
    system.querySelector('[data-ch-mirror-title]').textContent = descriptions[state][1];
  });
}

export function initChocolatineViewer() {
  const viewer = document.querySelector('[data-ch-viewer]');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  const image = viewer.querySelector('[data-ch-viewer-image]');
  const pane = viewer.querySelector('.ch-viewer-pan');
  const fit = viewer.querySelector('[data-ch-fit]');
  const native = viewer.querySelector('[data-ch-native]');
  let opener;
  function mode(actual) {
    image.style.width = actual ? `${image.naturalWidth}px` : '100%';
    image.style.maxHeight = actual ? 'none' : '72svh';
    fit.setAttribute('aria-pressed',String(!actual));
    native.setAttribute('aria-pressed',String(actual));
    pane.scrollTo(0,0);
  }
  document.querySelectorAll('[data-ch-preview]').forEach(link => link.addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault(); opener = link;
    image.src = link.href; image.alt = link.querySelector('img')?.alt || link.dataset.chTitle;
    viewer.querySelector('h2').textContent = link.dataset.chTitle;
    viewer.showModal(); mode(false);
  }));
  native.addEventListener('click', () => mode(true));
  fit.addEventListener('click', () => mode(false));
  viewer.querySelector('[data-ch-close]').addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => opener?.focus());
}

/** Reading position is a navigation aid; all chapters stay visible without JS. */
export function initSmartFridge() {
  const sections = document.querySelectorAll('[data-sf-chapter]');
  const links = [...document.querySelectorAll('.sf-reading-nav a')];
  if (!sections.length || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'step');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 });
  sections.forEach(section => observer.observe(section));
  const viewer = document.querySelector('[data-gantt-viewer]');
  const opener = document.querySelector('[data-gantt-open]');
  if (!viewer || !opener || typeof viewer.showModal !== 'function') return;
  const image = viewer.querySelector('img');
  const pane = viewer.querySelector('.sf-gantt-pan');
  const fit = viewer.querySelector('[data-gantt-fit]');
  const native = viewer.querySelector('[data-gantt-native]');
  function mode(actual) {
    image.style.width = actual ? `${image.naturalWidth}px` : '100%';
    fit.setAttribute('aria-pressed', String(!actual));
    native.setAttribute('aria-pressed', String(actual));
    pane.scrollTo(0, 0);
  }
  opener.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    viewer.showModal();
    mode(true);
  });
  fit.addEventListener('click', () => mode(false));
  native.addEventListener('click', () => mode(true));
  viewer.querySelector('[data-gantt-close]').addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => opener.focus());
}

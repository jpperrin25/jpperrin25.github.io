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

/** Full-slide reader: originals remain accessible as PDF without JavaScript. */
const slides = document.querySelector('[data-sf-slides]');
const slidesOpener = document.querySelector('[data-sf-slides-open]');
if (slides && slidesOpener && typeof slides.showModal === 'function') {
  const image = slides.querySelector('[data-sf-slide-image]');
  const counter = slides.querySelector('[data-sf-slide-count]');
  const previous = slides.querySelector('[data-sf-slide-prev]');
  const next = slides.querySelector('[data-sf-slide-next]');
  const base = image.getAttribute('src').replace(/01\.webp$/, '');
  let current = 1;
  function show(number) {
    current = Math.max(1, Math.min(19, number));
    image.src = `${base}${String(current).padStart(2, '0')}.webp`;
    image.alt = `Diapositive ${current} sur 19 de la soutenance Smart Fridge`;
    counter.textContent = `${current} / 19`;
    previous.disabled = current === 1;
    next.disabled = current === 19;
  }
  slidesOpener.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    show(1);
    slides.showModal();
  });
  previous.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  slides.querySelector('[data-sf-slides-close]').addEventListener('click', () => slides.close());
  slides.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      show(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  slides.addEventListener('close', () => slidesOpener.focus());
}

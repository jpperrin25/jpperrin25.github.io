/** Native dialog enhancement: image links remain usable without JavaScript. */
export function initPraticienne() {
  const viewer = document.querySelector('[data-pr-viewer]');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  const image = viewer.querySelector('[data-pr-viewer-image]');
  const title = viewer.querySelector('h2');
  let opener;
  document.querySelectorAll('[data-pr-preview]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      image.src = link.href;
      image.alt = link.querySelector('img')?.alt || link.dataset.prTitle;
      title.textContent = link.dataset.prTitle;
      viewer.showModal();
    });
  });
  viewer.querySelector('[data-pr-close]').addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => opener?.focus());
}

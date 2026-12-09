/** Native dialog keeps focus and Escape behavior; links work without JavaScript. */
export function initPopeye() {
  const viewer = document.querySelector('[data-capture-viewer]');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  const picture = viewer.querySelector('img');
  const caption = viewer.querySelector('p');
  let opener;
  document.querySelectorAll('[data-capture-open]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      opener = link;
      picture.src = link.href;
      picture.alt = link.querySelector('img').alt;
      caption.textContent = link.dataset.caption;
      viewer.showModal();
    });
  });
  viewer.querySelector('[data-capture-close]').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const box = viewer.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) viewer.close();
  });
  viewer.addEventListener('close', () => opener?.focus());
}

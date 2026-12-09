/** Progressive motion: content and links never depend on an animation finishing. */
export function initMotion() {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const active = new Set();
  const running = new WeakMap();
  const revealed = new WeakSet();
  let observer;

  function enter(element, { delay = 0, distance = 16, duration = 460 } = {}) {
    if (!element || document.documentElement?.dataset.motion === 'off' || preference.matches || typeof element.animate !== 'function') return;
    running.get(element)?.cancel();
    const animation = element.animate(
      [{ opacity: 0.25, transform: `translateY(${distance}px)` }, { opacity: 1, transform: 'translateY(0)' }],
      { duration, delay, easing: 'cubic-bezier(.2,.7,.25,1)', fill: 'backwards' },
    );
    active.add(animation);
    running.set(element, animation);
    const clear = () => {
      active.delete(animation);
      if (running.get(element) === animation) running.delete(element);
    };
    animation.finished.then(clear, clear);
  }

  function watchScroll() {
    observer?.disconnect();
    if (document.body?.classList.contains('v4') || preference.matches || !('IntersectionObserver' in window)) return;
    observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting && !entry.target.hidden);
      let projectIndex = 0;
      visible.forEach(entry => {
        const element = entry.target;
        if (!revealed.has(element)) {
          revealed.add(element);
          if (element.matches('.project-card')) {
            // Stagger only cards entering together; a later row starts immediately.
            enter(element, { delay: Math.min(projectIndex++, 3) * 90, distance: 26, duration: 620 });
          } else {
            // Animate immediate children so a heading leads its supporting text.
            const children = [...element.children].filter(child => !child.hidden);
            const parts = children.length ? children : [element];
            parts.forEach((part, index) => enter(part, {
              delay: Math.min(index, 4) * 75, distance: 20, duration: 580,
            }));
            element.addEventListener('focusin', () => {
              parts.forEach(part => running.get(part)?.cancel());
            }, { once: true });
          }
        }
        observer.unobserve(element);
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('[data-reveal]').forEach(element => {
      if (!revealed.has(element)) observer.observe(element);
    });
  }

  preference.addEventListener('change', () => {
    if (preference.matches) {
      active.forEach(animation => animation.cancel());
      active.clear();
    }
    watchScroll();
  });
  watchScroll();

  // Animate arrival without intercepting clicks, downloads or browser history.
  const navigationType = performance.getEntriesByType('navigation')[0]?.type;
  if (!document.body?.classList.contains('v4') && navigationType !== 'back_forward') {
    const heading = document.querySelector('.home-hero, .page-heading, .case-heading');
    if (!document.referrer && heading) {
      [...heading.children].forEach((child, index) => enter(child, { delay: Math.min(index, 3) * 60, distance: 12, duration: 500 }));
    } else {
      enter(document.querySelector('main'), { distance: 10, duration: 300 });
    }
  }
  return { enter };
}

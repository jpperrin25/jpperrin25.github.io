/** Avalon V4: native scroll drives composition; nothing captures the wheel. */
export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
export function passage(top, height, viewport) {
  return clamp((viewport - top) / Math.max(1, viewport + height));
}
export function initV4(motion) {
  const root = document.documentElement;
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const control = document.querySelector('[data-motion-toggle]');
  let manualPause = false;
  try { manualPause = localStorage.getItem('avalon-motion-paused') === 'true'; } catch { /* Optional preference storage. */ }
  let enabled = false;
  let frame = 0;
  const chapters = [...document.querySelectorAll('[data-chapter]')];
  const chapterImages = [...document.querySelectorAll('[data-chapter-image]')];
  const pictures = [...document.querySelectorAll('.project-image-link .project-art')];
  const timeline = document.querySelector('.timeline');
  const timelineItems = [...document.querySelectorAll('.timeline article')];
  const portrait = document.querySelector('.portrait-depth');
  const ink = [...document.querySelectorAll('[data-ink]')];
  const pools = [...document.querySelectorAll('.pool-gallery .project-card')];
  const cover = document.querySelector('.case-cinema');
  const marks = [...document.querySelectorAll('.skill-mark')];
  function update() {
    frame = 0;
    const viewport = window.innerHeight;
    const max = root.scrollHeight - viewport;
    root.style.setProperty('--read', max > 0 ? clamp(window.scrollY / max) : 0);
    // Chapter content remains in normal document order; only its decorative image is sticky.
    if (chapters.length) {
      let current = chapters[0];
      chapters.forEach(chapter => { const box = chapter.getBoundingClientRect(); if (box.top + box.height * .45 < viewport * .6) current = chapter; });
      chapterImages.forEach(image => {
        const selected = image.dataset.chapterImage === current.dataset.chapter;
        image.classList.toggle('is-current', selected);
        image.tabIndex = selected ? 0 : -1;
      });
    }
    if (timeline) {
      const box = timeline.getBoundingClientRect();
      timeline.style.setProperty('--timeline', clamp((viewport * .65 - box.top) / box.height));
      timelineItems.forEach(item => item.classList.toggle('is-past', item.getBoundingClientRect().top < viewport * .65));
    }
    if (!enabled) return;
    pictures.forEach(picture => {
      const box = picture.getBoundingClientRect();
      if (box.bottom < 0 || box.top > viewport) return;
      const progress = passage(box.top, box.height, viewport);
      picture.style.setProperty('--image-y', `${(progress - .5) * -22}px`);
      picture.style.setProperty('--image-scale', 1.06 + Math.abs(progress - .5) * .06);
    });
    if (portrait) {
      const box = portrait.parentElement.getBoundingClientRect();
      portrait.style.setProperty('--portrait-angle', `${-4 + passage(box.top, box.height, viewport) * 8}deg`);
    }
    ink.forEach(element => { const box = element.getBoundingClientRect(); element.style.setProperty('--ink-progress', `${passage(box.top, box.height, viewport) * 100}%`); });
    pools.forEach((element, index) => {
      const box = element.getBoundingClientRect();
      const p = passage(box.top, box.height, viewport) - .5;
      element.style.setProperty('--pool-angle', `${p * (index % 2 ? -14 : 14)}deg`);
      element.style.setProperty('--pool-rise', `${p * (index % 2 ? 28 : -28)}px`);
    });
    if (cover) {
      const box = cover.getBoundingClientRect(); const p = passage(box.top, box.height, viewport);
      cover.style.setProperty('--cover-angle', `${(1 - p) * 9}deg`);
      cover.style.setProperty('--cover-scale', .93 + p * .07);
    }
    marks.forEach(element => { const box = element.getBoundingClientRect(); element.style.setProperty('--mark-turn', `${passage(box.top, box.height, viewport) * 95}deg`); });
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  function sync() {
    enabled = !preference.matches && !manualPause;
    root.dataset.motion = enabled ? 'on' : 'off';
    document.body.classList.toggle('motion-live', enabled);
    if (!enabled) {
      document.getAnimations().filter(animation => animation.effect?.target?.closest?.('main')).forEach(animation => animation.cancel());
      document.querySelectorAll('[style]').forEach(element => {
        ['--tilt-x','--tilt-y','--pointer-x','--pointer-y','--pool-angle','--pool-rise','--image-y','--image-scale','--cover-angle','--cover-scale','--portrait-angle','--mark-turn'].forEach(name => element.style.removeProperty(name));
      });
    }
    if (control) {
      control.hidden = false;
      control.setAttribute('aria-pressed', String(!enabled));
      control.textContent = preference.matches ? 'Animations réduites · réglage système' : enabled ? 'Mettre les animations en pause' : 'Activer les animations';
      control.disabled = preference.matches;
    }
    schedule();
  }
  control?.addEventListener('click', () => {
    manualPause = !manualPause;
    try { localStorage.setItem('avalon-motion-paused', String(manualPause)); } catch { /* No storage required. */ }
    sync();
  });
  preference.addEventListener('change', sync);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('pageshow', schedule);
  document.addEventListener('visibilitychange', () => {
    document.body.classList.toggle('page-hidden', document.hidden);
    if (!document.hidden) schedule();
  });
  document.querySelectorAll('.sculpture,.project-image-link,.skill-block,.capture-panel').forEach(element => {
    element.addEventListener('pointermove', event => {
      if (!enabled || !fine.matches) return;
      const box = element.getBoundingClientRect();
      const x = clamp((event.clientX - box.left) / box.width) - .5;
      const y = clamp((event.clientY - box.top) / box.height) - .5;
      element.style.setProperty('--pointer-x', `${x * 18}deg`);
      element.style.setProperty('--pointer-y', `${y * -18}deg`);
      element.style.setProperty('--tilt-x', `${y * -5}deg`);
      element.style.setProperty('--tilt-y', `${x * 5}deg`);
      element.style.setProperty('--light-x', `${(x + .5) * 100}%`);
      element.style.setProperty('--light-y', `${(y + .5) * 100}%`);
    }, { passive: true });
    element.addEventListener('pointerleave', () => {
      ['--pointer-x','--pointer-y','--tilt-x','--tilt-y'].forEach(name => element.style.removeProperty(name));
    });
  });
  if ('IntersectionObserver' in window) {
    const visibility = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle('is-offscreen', !entry.isIntersecting)));
    document.querySelectorAll('.sculpture,.ribbon,.contact-orbit,.popeye-blueprint,.sf-signal').forEach(element => visibility.observe(element));

  }
  sync();
  return { refresh: schedule };
}

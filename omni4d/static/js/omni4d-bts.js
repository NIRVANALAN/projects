/* Behind the scenes: stages of the method figure. The strip shows crops of the 600-dpi figure; selecting a stage outlines
 * it on the figure, and clicking a part of the figure selects its stage in the strip. While the figure is on screen the
 * outline tours the stages in order; a click continues the tour from the stage picked. */
(() => {
  'use strict';
  document.addEventListener('DOMContentLoaded', () => {
    const root = document.querySelector('[data-bts]'), fig = document.querySelector('[data-method-figure]');
    if (!root || !fig) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const [W, H] = root.dataset.btsSize.split(',').map(Number);
    const buttons = [...root.querySelectorAll('[data-bts-step]')], texts = [...root.querySelectorAll('[data-bts-text]')];
    const strip = root.querySelector('.bts-strip'), focus = fig.querySelector('[data-method-focus]');
    const boxes = buttons.map(b => (b.dataset.box || b.dataset.crop).split(',').map(Number));
    const DWELL = 4000;
    root.style.setProperty('--dwell', DWELL / 1000 + 's');
    buttons.forEach(b => {
      const [x, y, w, h] = b.dataset.crop.split(',').map(Number), img = b.querySelector('.bts-img');
      img.style.aspectRatio = `${w} / ${h}`;
      b.style.setProperty('--grow', Math.min(2.2, Math.max(.6, w / h)).toFixed(3));
      img.style.backgroundImage = `url("${root.dataset.btsImage}")`;
      img.style.backgroundSize = `${W / w * 100}% ${H / h * 100}%`;
      img.style.backgroundPosition = `${x / (W - w) * 100}% ${y / (H - h) * 100}%`;
    });
    let cur = -1, timer = 0, onScreen = false, hold = false;
    const show = (i, scroll) => {
      cur = i;
      buttons.forEach((b, j) => { b.setAttribute('aria-selected', String(i === j)); b.classList.toggle('is-on', i === j); });
      texts.forEach((t, j) => { t.hidden = i !== j; });
      const [x, y, w, h] = boxes[i];
      focus.hidden = false; fig.classList.add('is-focus');
      Object.assign(focus.style, {left: `${x / W * 100}%`, top: `${y / H * 100}%`, width: `${w / W * 100}%`, height: `${h / H * 100}%`});
      if (scroll && strip.scrollWidth > strip.clientWidth) {
        const b = buttons[i]; strip.scrollTo({left: strip.scrollLeft + b.getBoundingClientRect().left - strip.getBoundingClientRect().left, behavior: 'smooth'});
      }
      // restart the dwell underline
      const nm = buttons[i].querySelector('.bts-name'); nm.style.animation = 'none'; nm.offsetWidth; nm.style.animation = '';
    };
    const tour = delay => {
      clearTimeout(timer);
      if (reduced) { root.classList.remove('is-touring'); return; }
      root.classList.toggle('is-touring', onScreen && !hold);
      timer = setTimeout(function next() {
        if (!onScreen || hold || document.hidden) { timer = setTimeout(next, 800); return; }
        show((cur + 1) % buttons.length, true); timer = setTimeout(next, DWELL);
      }, delay);
    };
    buttons.forEach((b, i) => b.addEventListener('click', () => { show(i, false); tour(2 * DWELL); }));
    fig.addEventListener('click', e => {
      if (e.target.closest('a')) return;
      const r = fig.getBoundingClientRect(), px = (e.clientX - r.left) / r.width * W, py = (e.clientY - r.top) / r.height * H;
      let best = -1, area = Infinity;
      boxes.forEach(([x, y, w, h], i) => { if (px >= x && px <= x + w && py >= y && py <= y + h && w * h < area) { best = i; area = w * h; } });
      if (best >= 0) { show(best, true); tour(2 * DWELL); }
    });
    strip.addEventListener('mouseenter', () => { hold = true; root.classList.add('is-paused'); });
    strip.addEventListener('mouseleave', () => { hold = false; root.classList.remove('is-paused'); });
    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; root.classList.toggle('is-touring', onScreen && !reduced); }, {threshold: .3}).observe(fig);
    show(0, false); tour(DWELL);
  });
})();

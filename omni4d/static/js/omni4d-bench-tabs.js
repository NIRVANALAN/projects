/* index_v2: show the paper's tables in #results one at a time, as tabs (after the UGG page). Each table block is its
 * <h3> plus the siblings up to the next <h3>; a link opens the table's page in the paper PDF. */
(() => {
  'use strict';
  const root = document.querySelector('.v2 #results .page-width');
  if (!root) return;
  const SHORT = {'Tab. 1': 'Interfaces', 'Tab. 2': 'Roles', 'Tab. 4': 'Generation (DL3DV)', 'Tab. 5': 'Perception',
                 'Supp. Tab. S12': 'Generation (held-out)', 'Tab. 3': 'Forecasting', 'Tab. 6': 'Interpolation', 'Tab. 7': 'Robot'};
  const PAGE = {'Tab. 1': 6, 'Tab. 2': 6, 'Tab. 3': 7, 'Tab. 4': 7, 'Tab. 5': 8, 'Tab. 6': 8, 'Tab. 7': 8, 'Supp. Tab. S12': 21};
  const ORDER = ['Tab. 1', 'Tab. 2', 'Tab. 5', 'Tab. 4', 'Supp. Tab. S12', 'Tab. 3', 'Tab. 6', 'Tab. 7'];
  const panels = {};
  [...root.querySelectorAll('h3')].forEach(h => {
    const ref = h.querySelector('.tab-ref')?.textContent.trim();
    if (!ref) return;
    const p = document.createElement('div'); p.className = 'bm-panel'; p.setAttribute('role', 'tabpanel');
    const nodes = [h]; let n = h.nextElementSibling;
    while (n && n.tagName !== 'H3' && !n.classList.contains('tables-grid')) { nodes.push(n); n = n.nextElementSibling; }
    nodes.forEach(x => p.append(x));
    const a = document.createElement('p'); a.className = 'bm-src';
    a.innerHTML = `<a href="static/pdfs/omni4d-paper.pdf#page=${PAGE[ref]}" target="_blank" rel="noopener">Paper · ${ref} ↗</a>`;
    p.append(a); panels[ref] = p;
  });
  root.querySelectorAll('.tables-grid').forEach(g => g.remove());
  const tabs = document.createElement('div'); tabs.className = 'bm-tabs'; tabs.setAttribute('role', 'tablist');
  const keys = ORDER.filter(k => panels[k]);
  const show = k => keys.forEach(j => {
    panels[j].hidden = j !== k; tabs.querySelector(`[data-k="${j}"]`).setAttribute('aria-selected', String(j === k)); });
  keys.forEach(k => {
    const b = document.createElement('button'); b.type = 'button'; b.dataset.k = k; b.setAttribute('role', 'tab');
    b.textContent = SHORT[k]; b.addEventListener('click', () => show(k)); tabs.append(b);
  });
  const intro = root.querySelector('.section-intro');
  intro.after(tabs); keys.forEach(k => root.append(panels[k]));
  show(keys[0]);
})();

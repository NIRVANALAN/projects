/* Roles widget (1123): paper Fig. 3 drawn as SVG (stream thumbnails, encoders, token cells, per-stream Attn/FFN, the joint
 * attention and shared FFN bars, decoders), with one task's roles at a time. Each task shows a real case from this page:
 * the thumbnails on the left are what was given, those on the right what Omni4D generated (img/roles, cut from the page's
 * media by build_roles_thumbs_1123.py). Chips cycle until one is clicked. */
(() => {
  'use strict';
  const root = document.querySelector('[data-roles-widget]');
  if (!root) return;
  // G given, N generated, - off; three cells = early / middle / late frames of the window (paper Fig. 4)
  const STREAMS = [['video', 'Video', 'VAE enc.', 'VAE dec.', 'v'], ['dino', 'DINOv3', 'DINOv3', 'PCA', 'f'], ['depth', 'Depth', 'VAE enc.', 'VAE dec.', 'd'],
                   ['ray', 'Ray map', 'VAE enc.', 'VAE dec.', 'c'], ['track', 'Track video', 'VAE enc.', 'VAE dec.', 't'], ['action', 'Action video', 'VAE enc.', 'VAE dec.', 'a']];
  const TASKS = [
    ['Perceive', {video: 'GGG', dino: 'GGG', depth: 'NNN', ray: 'NNN', track: '---', action: '---'}, 'Given the video and its DINOv3 features, generate depth and a ray map (the cameras) for every frame.',
     {in: ['video', 'dino'], out: ['depth', 'ray']}, 'Example: DROID, held-out window.'],
    ['Control', {video: 'GNN', dino: 'GNN', depth: 'GGG', ray: 'GGG', track: '---', action: '---'}, 'Given frame 0 and the depth and camera of every frame, generate the video.',
     {in: ['video', 'depth'], out: ['video']}, 'Example: DL3DV, held-out scene (Sec. 3.1); the camera path is given as the ray map.'],
    ['Forecast (joint future)', {video: 'GGN', dino: 'GGN', depth: 'NNN', ray: 'NNN', track: '---', action: '---'}, 'Given the video and DINOv3 features of the first frames, generate the future frames jointly with the depth and cameras of every frame.',
     {in: ['video'], out: ['video', 'depth']}, 'Example: Cityscapes, frames 1, 4, 7, 10 given, frame 19 generated with its depth (Sec. 4.1).'],
    ['Interpolate (joint)', {video: 'GNG', dino: 'GNG', depth: 'NNN', ray: 'NNN', track: '---', action: '---'}, 'Given the video and DINOv3 features of the first and last frames, generate the frames between, jointly with the depth and cameras of every frame.',
     {in: ['video'], out: ['video', 'depth']}, 'Example: DROID, frames 0 and 17–20 given, frame 9 generated with its depth.'],
    ['Track forecast', {video: 'GNN', dino: 'GNN', depth: 'GGG', ray: 'GGG', track: 'GNN', action: '---'}, 'Given the video, DINOv3 features and track video of the first frames, and depth and camera of every frame, generate the future frames jointly with their track video.',
     {in: ['video', 'dino', 'depth', 'ray', 'track'], out: ['video', 'dino', 'track']}, 'Example: DROID, held-out window, frames 0–8 given, frame 20 shown; the generated tracks can be shown but not scored (the VAE does not keep the point colors).'],
    ['Generate (joint 4D)', {video: 'GNN', dino: 'NNN', depth: 'NNN', ray: 'NNN', track: '---', action: '---'}, 'Given frame 0, generate the video jointly with its DINOv3 features, depth and cameras.',
     {in: ['video'], out: ['video', 'dino', 'depth', 'ray']}, 'Example: DL3DV campus entrance, frame 20 shown (Supp. Tab. S14 run, 25 steps).'],
    ['Act', {video: 'GNN', dino: 'NNN', depth: 'NNN', ray: '---', track: '---', action: 'NNN'}, 'Robot model (trained separately): given frame 0, generate the action video and the video.',
     {in: ['video'], out: ['video', 'action']}, 'Example: RoboTwin 2.0, stack blocks.'],
    ['Steer', {video: 'GNN', dino: 'GNN', depth: '---', ray: '---', track: 'GGG', action: '---'}, 'Given frame 0 (video and DINOv3) and a track video, generate a video whose points move as drawn; depth and camera are off.',
     {in: ['video', 'track'], out: ['video']}, 'Example: DROID, held-out window (Sec. 3.4); the track video is drawn with trails.']];
  // what the text input held in each example (the paper's runs): empty prompt unless the protocol gives a caption or instruction
  // where each task's results are on the page (null: no gallery of its own)
  const JUMP = ['#perception', '#generation', '#prediction', '#results', null, null, '#robot', '#generation'];
  const TEXT = ['Text: empty prompt', 'Text: scene caption', 'Text: empty prompt', 'Text: empty prompt', 'Text: empty prompt', 'Text: scene caption', 'Text: task instruction', 'Text: empty prompt'];
  const NS = 'http://www.w3.org/2000/svg';
  const mk = (tag, at, parent) => { const n = document.createElementNS(NS, tag); Object.entries(at || {}).forEach(([k, v]) => n.setAttribute(k, v)); if (parent) parent.append(n); return n; };
  const W = 940, top = 96, step = 66, tw = 76, th = 48;
  const X = {nameR: 80, th0: 92, enc0: 186, enc1: 236, cell0: 254, px0: 350, a0: 364, a1: 444, jb: 462, fb: 494, b0: 532, b1: 612, px1: 626,
             ocell0: 646, dec0: 712, dec1: 762, oth0: 780, nameL: 870}, cw = 14, cg = 3;
  const H = top + step * STREAMS.length + 26;
  const svg = mk('svg', {viewBox: `0 0 ${W} ${H}`, class: 'rw-svg', role: 'img', 'aria-label': 'Paper Figure 3 with the roles of the selected task and a real example'});
  const defs = mk('defs', {}, svg);
  const mar = mk('marker', {id: 'rw-arr', viewBox: '0 0 6 6', refX: 5.5, refY: 3, markerWidth: 6, markerHeight: 6, orient: 'auto'}, defs);
  mk('path', {d: 'M0,0 L6,3 L0,6 z', class: 'rw-head'}, mar);
  const arrow = (x0, x1, y, g, cls = '') => mk('path', {d: `M${x0},${y} H${x1}`, class: 'rw-path ' + cls, 'marker-end': 'url(#rw-arr)'}, g);
  const rowY = i => top + i * step + step / 2;
  // the robot model's action stream sits on a shaded band, under the (translucent) transformer, as in Fig. 3
  mk('rect', {x: 2, y: rowY(5) - step / 2 + 2, width: W - 4, height: step - 4, rx: 6, class: 'rw-band'}, svg);
  mk('rect', {x: X.px0, y: top - 30, width: X.px1 - X.px0, height: step * STREAMS.length + 38, rx: 8, class: 'rw-core'}, svg);
  mk('text', {x: (X.px0 + X.px1) / 2, y: top - 12, 'text-anchor': 'middle', class: 'rw-core-t'}, svg).textContent = 'Video diffusion model';
  // text prompt or instruction
  const tx = (X.px0 + X.px1) / 2;
  mk('rect', {x: tx - 130, y: 8, width: 260, height: 30, rx: 6, class: 'rw-text'}, svg);
  const textT = mk('text', {x: tx, y: 28, 'text-anchor': 'middle', class: 'rw-small rw-textt'}, svg);
  arrow(tx, tx, 0, svg).setAttribute('d', `M${tx},39 V${top - 32}`);
  // legend as in Fig. 3
  [[16, 'g', 'given'], [124, 'n', 'generated']].forEach(([x, k, t]) => {
    [0, 1, 2].forEach(j => mk('rect', {x: x + j * 13, y: 18, width: 11, height: 11, rx: 2, class: `rw-cell rw-${k}${j}`}, svg));
    mk('text', {x: x + 44, y: 28, class: 'rw-leg rw-leg-' + k}, svg).textContent = t;
  });
  // time axis of the token cells: temporal modality forcing assigns roles per frame
  [[X.cell0, 'in'], [X.ocell0, 'out']].forEach(([x]) => mk('text', {x: x + 24, y: top - 4, 'text-anchor': 'middle', class: 'rw-small rw-time'}, svg).textContent = 'early · mid · late');
  const by0 = top + 2, bh = step * STREAMS.length - 4;
  [[X.jb, 'Joint attention across streams'], [X.fb, 'FFN (shared)']].forEach(([x, t]) => {
    mk('rect', {x, y: by0, width: 22, height: bh, rx: 4, class: 'rw-blk'}, svg);
    const cy = by0 + bh / 2;
    mk('text', {x: x + 15, y: cy, 'text-anchor': 'middle', class: 'rw-vert', transform: `rotate(-90 ${x + 15} ${cy})`}, svg).textContent = t;
  });
  const trap = (x0, x1, y, wideLeft, g, label) => {
    const a = 22, b = 13, p = wideLeft ? `${x0},${y - a} ${x1},${y - b} ${x1},${y + b} ${x0},${y + a}` : `${x0},${y - b} ${x1},${y - a} ${x1},${y + a} ${x0},${y + b}`;
    mk('polygon', {points: p, class: 'rw-trap'}, g);
    const words = label.split(' ');
    words.forEach((w, k) => mk('text', {x: (x0 + x1) / 2, y: y + 4 + (k - (words.length - 1) / 2) * 13, 'text-anchor': 'middle', class: 'rw-small'}, g).textContent = w);
  };
  const stack = (x, y, g) => {
    const ims = [], cards = [];
    [[-6, -6], [-3, -3], [0, 0]].forEach(([dx, dy]) => {
      cards.push(mk('rect', {x: x + dx, y: y - th / 2 + dy, width: tw, height: th, rx: 2, class: 'rw-card'}, g));
      ims.push(mk('image', {x: x + dx, y: y - th / 2 + dy, width: tw, height: th, preserveAspectRatio: 'xMidYMid slice'}, g));
    });
    const empty = mk('text', {x: x + tw / 2, y: y + 4, 'text-anchor': 'middle', class: 'rw-small rw-empty'}, g);
    return {ims, empty, cards};
  };
  const math = (x, y, sym, sup, g) => { const t = mk('text', {x, y, 'text-anchor': 'middle', class: 'rw-math'}, g); t.textContent = sym;
    mk('tspan', {dy: -4, 'font-size': '9'}, t).textContent = sup; };
  const rows = {};
  STREAMS.forEach(([key, name, enc, dec, sup], i) => {
    const y = rowY(i), gin = mk('g', {class: 'rw-row'}, svg), gout = mk('g', {class: 'rw-out'}, svg);
    const nm = name.split(' ');
    nm.forEach((w, k) => mk('text', {x: X.nameR, y: y + 5 + (k - (nm.length - 1) / 2) * 16, 'text-anchor': 'end', class: 'rw-name'}, gin).textContent = w);
    const sin = stack(X.th0, y, gin);
    arrow(X.th0 + tw + 2, X.enc0 - 1, y, gin);
    trap(X.enc0, X.enc1, y, true, gin, enc);
    arrow(X.enc1 + 1, X.cell0 - 2, y, gin);
    const cells = [0, 1, 2].map(k => mk('rect', {x: X.cell0 + k * (cw + cg), y: y - cw / 2, width: cw, height: cw, rx: 2, class: 'rw-cell'}, gin));
    math(X.cell0 + 24, y - 14, 'x', sup, gin);
    const c1 = X.cell0 + 3 * (cw + cg);
    const pin = arrow(c1 + 1, X.a0 - 1, y, gin, 'rw-pin'); pin.id = `rw-in-${key}`;
    math((c1 + X.px0) / 2 + 10, y - 8, 'τ', sup, gin);
    mk('rect', {x: X.a0, y: y - 13, width: X.a1 - X.a0, height: 26, rx: 4, class: 'rw-blk'}, gin);
    mk('text', {x: (X.a0 + X.a1) / 2, y: y + 5, 'text-anchor': 'middle', class: 'rw-attn'}, gin).textContent = 'Attn, FFN';
    arrow(X.a1 + 1, X.jb - 1, y, gin); arrow(X.jb + 23, X.fb - 1, y, gin); arrow(X.fb + 23, X.b0 - 1, y, gin);
    mk('rect', {x: X.b0, y: y - 13, width: X.b1 - X.b0, height: 26, rx: 4, class: 'rw-blk'}, gin);
    mk('text', {x: (X.b0 + X.b1) / 2, y: y + 5, 'text-anchor': 'middle', class: 'rw-attn'}, gin).textContent = 'Attn, FFN';
    let ocells = [], pout = null, sout = null;
    if (dec) {
      pout = arrow(X.b1 + 1, X.ocell0 - 2, y, gout, 'rw-pout'); pout.id = `rw-out-${key}`;
      ocells = [0, 1, 2].map(k => mk('rect', {x: X.ocell0 + k * (cw + cg), y: y - cw / 2, width: cw, height: cw, rx: 2, class: 'rw-cell'}, gout));
      const o1 = X.ocell0 + 3 * (cw + cg);
      if (dec === 'PCA') {
        arrow(o1 + 1, X.oth0 - 8, y, gout);
        mk('text', {x: (X.dec0 + X.dec1) / 2, y: y - 6, 'text-anchor': 'middle', class: 'rw-small rw-pca'}, gout).textContent = 'PCA';
      } else {
        arrow(o1 + 1, X.dec0 - 1, y, gout); trap(X.dec0, X.dec1, y, false, gout, dec); arrow(X.dec1 + 1, X.oth0 - 8, y, gout);
      }
      sout = stack(X.oth0 + 6, y, gout);
      nm.forEach((w, k) => mk('text', {x: X.nameL, y: y + 5 + (k - (nm.length - 1) / 2) * 16, class: 'rw-name'}, gout).textContent = w);
    }
    [[pin, gin, 0], [pin, gin, 1.1]].concat(pout ? [[pout, gout, 0.5], [pout, gout, 1.6]] : []).forEach(([p, gg, b]) => {
      const tok = mk('rect', {width: 6, height: 6, rx: 1.5, x: -3, y: -3, class: 'rw-tok'}, gg);
      const am = mk('animateMotion', {dur: '2.2s', repeatCount: 'indefinite', begin: `-${b}s`}, tok);
      mk('mpath', {href: '#' + p.id}, am);
    });
    rows[key] = {gin, gout, cells, ocells, sin, sout};
  });
  const setStack = (s, src, label) => {
    s.ims.forEach(im => { if (src) im.setAttribute('href', src); else im.removeAttribute('href'); im.style.display = src ? '' : 'none'; });
    s.empty.textContent = src ? '' : label;
    s.cards.forEach(c => c.setAttribute('class', src ? 'rw-card' : 'rw-card rw-card-e'));   // nothing given or shown: a dashed placeholder
  };
  const chips = document.createElement('div'); chips.className = 'rw-chips'; chips.setAttribute('role', 'tablist');
  const note = document.createElement('p'); note.className = 'rw-note'; note.setAttribute('aria-live', 'polite');
  const legend = document.createElement('p'); legend.className = 'rw-legend';
  legend.textContent = 'Roles as recorded for each example\'s run. Three cells per stream: early, middle and late frames; dashed: off. Click a cell to set your own roles. Thumbnails: what the example was given (left) and what Omni4D generated (right).';
  let cur = 0, user = false, custom = null;
  const T3 = ['early', 'middle', 'late'], NAME = Object.fromEntries(STREAMS.map(([k, n]) => [k, n]));
  const describe = roles => {        // custom roles in words: per stream, which frames are given and which generated
    const part = c => STREAMS.map(([k]) => [k, [0, 1, 2].filter(t => roles[k][t] === c)]).filter(([, ts]) => ts.length)
      .map(([k, ts]) => `${NAME[k]}${ts.length === 3 ? '' : ' (' + ts.map(t => T3[t]).join(', ') + ')'}`).join(', ');
    const g = part('G'), n = part('N');
    return `<b>Custom.</b> Given: ${g || 'nothing'}. Generated: ${n || 'nothing'}. <span class="rw-ex">Training samples such roles for every stream and frame (modality forcing); no example is shown for a custom choice.</span>`;
  };
  const paint = (roles, ex, slug) => {
    STREAMS.forEach(([key]) => {
      const r = roles[key], row = rows[key], given = r.includes('G'), gen = r.includes('N');
      row.gin.dataset.on = String(given); row.gin.dataset.off = String(r === '---'); row.gout.dataset.on = String(gen);
      row.cells.forEach((c, t) => c.setAttribute('class', 'rw-cell rw-click rw-' + ({G: 'g', N: 'n', '-': 'o'})[r[t]] + t));
      row.ocells.forEach((c, t) => c.setAttribute('class', 'rw-cell rw-' + (r[t] === 'N' ? 'n' : 'o') + t));
      setStack(row.sin, ex && given && ex.in.includes(key) ? `static/img/roles/${slug}_in_${key}.webp?v=20261124m` : null, given && ex ? 'not shown' : '');
      if (row.sout) setStack(row.sout, ex && gen && ex.out.includes(key) ? `static/img/roles/${slug}_out_${key}.webp?v=20261124m` : null, gen && ex ? 'not shown' : '');
    });
  };
  const toCustom = () => { user = true; if (!custom) custom = Object.fromEntries(STREAMS.map(([k]) => [k, TASKS[cur][1][k].split('')])); };
  const paintCustom = () => {
    const roles = Object.fromEntries(STREAMS.map(([k]) => [k, custom[k].join('')]));
    [...chips.children].forEach((b, j) => b.setAttribute('aria-selected', String(j === TASKS.length)));
    paint(roles, null, ''); note.innerHTML = describe(roles); textT.textContent = 'Text prompt (optional)';
  };
  // pick a task, or set the roles yourself per stream (rows) and time (cells): click a cell to cycle given, generated, off
  STREAMS.forEach(([key]) => rows[key].cells.forEach((c, t) => {
    c.style.cursor = 'pointer';
    c.addEventListener('click', () => { toCustom(); custom[key][t] = {G: 'N', N: '-', '-': 'G'}[custom[key][t]]; paintCustom(); });
  }));
  const show = k => {
    cur = k; custom = null; const [tname, roles, text, ex, cap] = TASKS[k], slug = tname.split(' ')[0].toLowerCase();
    [...chips.children].forEach((b, j) => b.setAttribute('aria-selected', String(j === k)));
    paint(roles, ex, slug);
    note.innerHTML = `<b>${tname}.</b> ${text} <span class="rw-ex">${cap}</span>` + (JUMP[k] ? ` <a class="rw-jump" href="${JUMP[k]}">See the results ↓</a>` : '');
    textT.textContent = TEXT[k];
  };
  TASKS.forEach(([name], k) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'rw-chip'; b.textContent = name; b.setAttribute('role', 'tab');
    b.addEventListener('click', () => { user = true; show(k); }); chips.append(b);
  });
  { const b = document.createElement('button'); b.type = 'button'; b.className = 'rw-chip rw-chip-c'; b.textContent = 'Custom: click the cells'; b.setAttribute('role', 'tab');
    b.addEventListener('click', () => { toCustom(); paintCustom(); }); chips.append(b); }
  root.append(chips, svg, note, legend);
  show(0);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => { if (!user && !document.hidden) show((cur + 1) % TASKS.length); }, 5000);
})();
